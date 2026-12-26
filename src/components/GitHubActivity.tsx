import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Section from "./Section";
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  Code2,
  ExternalLink,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Radio,
  RefreshCw,
  Star,
  UserPlus,
  Users,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const GITHUB_USERNAME = "aritraadak-hub";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CACHE_KEY = "gh_dashboard_aritraadak_v2";
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes (stays well under 60 req/hr unauth limit)
const AUTO_REFRESH_MS = 10 * 60 * 1000; // Periodic refresh while tab is open & visible

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  updated_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at?: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    action?: string;
    ref?: string | null;
    ref_type?: string;
    size?: number;
    commits?: { sha: string; message: string }[];
    pull_request?: { title?: string; number?: number };
    issue?: { title?: string; number?: number };
    member?: { login?: string };
    release?: { tag_name?: string; name?: string };
  };
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionPayload {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface DashboardCache {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  totalStars: number | null;
  events: GitHubEvent[];
  contributions: ContributionPayload | null;
  syncedAt: number;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#264DE4",
  C: "#A8B9CC",
  "C++": "#00599C",
  Kotlin: "#A97BFF",
  Java: "#EA2D2E",
  Shell: "#89E051",
  Jupyter: "#DA5B0B",
};

const LEVEL_COLORS: Record<number, string> = {
  0: "rgba(255, 255, 255, 0.055)",
  1: "rgba(255, 106, 0, 0.28)",
  2: "rgba(255, 106, 0, 0.5)",
  3: "rgba(255, 106, 0, 0.76)",
  4: "#FF6A00",
};

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatExactDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function readCache(): DashboardCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DashboardCache;
    if (!parsed || typeof parsed.syncedAt !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data: DashboardCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

/* Build 7-row (Sun..Sat) week columns for a given year's daily contribution entries */
function buildCalendarWeeks(days: ContributionDay[]) {
  if (!days.length) return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { col: number; label: string }[] };

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstParts = sorted[0].date.split("-").map(Number);
  const firstDate = new Date(firstParts[0], firstParts[1] - 1, firstParts[2]);
  const leadingBlanks = firstDate.getDay(); // 0 = Sun

  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...sorted,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthLabels: { col: number; label: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, col) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const m = Number(firstValid.date.split("-")[1]) - 1;
    if (m !== lastMonth) {
      lastMonth = m;
      monthLabels.push({ col, label: MONTH_SHORT[m] });
    }
  });

  return { weeks, monthLabels };
}

function describeGitHubEvent(ev: GitHubEvent): {
  label: string;
  detail: string;
  kind: "commit" | "star" | "pr" | "member" | "repo";
} {
  const shortRepo = ev.repo.name.includes("/") ? ev.repo.name.split("/")[1] : ev.repo.name;
  switch (ev.type) {
    case "PushEvent": {
      const commits = ev.payload?.commits ?? [];
      const count = ev.payload?.size ?? commits.length;
      const firstMsg = commits[0]?.message?.split("\n")[0];
      return {
        label: count > 1 ? `Pushed ${count} commits` : count === 1 ? "Pushed 1 commit" : "Pushed updates",
        detail: firstMsg ? `${shortRepo} · ${firstMsg}` : shortRepo,
        kind: "commit",
      };
    }
    case "CreateEvent":
      return {
        label: `Created ${ev.payload?.ref_type || "repository"}`,
        detail: ev.payload?.ref ? `${shortRepo} (${ev.payload.ref})` : shortRepo,
        kind: "repo",
      };
    case "PullRequestEvent":
      return {
        label: `PR ${ev.payload?.action || "updated"}`,
        detail: ev.payload?.pull_request?.title || shortRepo,
        kind: "pr",
      };
    case "IssuesEvent":
      return {
        label: `Issue ${ev.payload?.action || "updated"}`,
        detail: ev.payload?.issue?.title || shortRepo,
        kind: "pr",
      };
    case "WatchEvent":
      return {
        label: "Starred repository",
        detail: ev.repo.name,
        kind: "star",
      };
    case "ForkEvent":
      return {
        label: "Forked repository",
        detail: ev.repo.name,
        kind: "repo",
      };
    case "PublicEvent":
      return {
        label: "Made repository public",
        detail: shortRepo,
        kind: "repo",
      };
    case "MemberEvent":
      return {
        label: ev.payload?.member?.login
          ? `Added collaborator @${ev.payload.member.login}`
          : "Updated collaborators",
        detail: shortRepo,
        kind: "member",
      };
    case "ReleaseEvent":
      return {
        label: `Released ${ev.payload?.release?.tag_name || "version"}`,
        detail: ev.payload?.release?.name || shortRepo,
        kind: "repo",
      };
    default:
      return {
        label: ev.type.replace(/Event$/, ""),
        detail: shortRepo,
        kind: "repo",
      };
  }
}

export default function GitHubActivity() {
  const prefersReduced = useReducedMotion() ?? false;
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [totalStars, setTotalStars] = useState<number | null>(null);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [contributions, setContributions] = useState<ContributionPayload | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [syncedAt, setSyncedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [hovered, setHovered] = useState<{ day: ContributionDay; x: number; y: number } | null>(null);

  const fetchAll = useCallback(async (force = false, signal?: AbortSignal) => {
    const cached = readCache();
    const isFresh = cached && Date.now() - cached.syncedAt < CACHE_TTL_MS;

    if (cached && !force) {
      setUser(cached.user);
      setRepos(cached.repos);
      setTotalStars(typeof cached.totalStars === "number" ? cached.totalStars : null);
      setEvents(Array.isArray(cached.events) ? cached.events : []);
      setContributions(cached.contributions);
      setSyncedAt(cached.syncedAt);
      if (cached.contributions?.total) {
        const yrs = Object.keys(cached.contributions.total).sort((a, b) => Number(b) - Number(a));
        if (yrs.length) setSelectedYear((prev) => prev || yrs[0]);
      }
      if (isFresh) {
        setLoading(false);
        setNotice(null);
        return;
      }
    }

    if (force) setRefreshing(true);
    else if (!cached) setLoading(true);

    try {
      const [userRes, repoRes, eventsRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: { Accept: "application/vnd.github+json" },
          signal,
        }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`, {
          headers: { Accept: "application/vnd.github+json" },
          signal,
        }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=15`, {
          headers: { Accept: "application/vnd.github+json" },
          signal,
        }),
        fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`, {
          signal,
        }),
      ]);

      if (signal?.aborted) return;

      let nextUser = cached?.user ?? null;
      let nextRepos = cached?.repos ?? [];
      let nextTotalStars = typeof cached?.totalStars === "number" ? cached.totalStars : null;
      let nextEvents = Array.isArray(cached?.events) ? cached.events : [];
      let nextContrib = cached?.contributions ?? null;
      let rateLimited = false;
      let anyUpdated = false;

      if (userRes.status === "fulfilled") {
        if (userRes.value.status === 403 || userRes.value.status === 429) {
          rateLimited = true;
        } else if (userRes.value.ok) {
          nextUser = (await userRes.value.json()) as GitHubUser;
          anyUpdated = true;
        }
      }

      if (repoRes.status === "fulfilled") {
        if (repoRes.value.status === 403 || repoRes.value.status === 429) {
          rateLimited = true;
        } else if (repoRes.value.ok) {
          const raw = (await repoRes.value.json()) as GitHubRepo[];
          if (Array.isArray(raw)) {
            nextTotalStars = raw.reduce(
              (sum, repo) => sum + (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
              0
            );
            nextRepos = raw
              .slice()
              .sort((a, b) => {
                const ta = new Date(a.pushed_at || a.updated_at).getTime();
                const tb = new Date(b.pushed_at || b.updated_at).getTime();
                return tb - ta;
              })
              .slice(0, 8);
            anyUpdated = true;
          }
        }
      }

      if (eventsRes.status === "fulfilled") {
        if (eventsRes.value.status === 403 || eventsRes.value.status === 429) {
          rateLimited = true;
        } else if (eventsRes.value.ok) {
          const rawEvents = (await eventsRes.value.json()) as GitHubEvent[];
          if (Array.isArray(rawEvents)) {
            nextEvents = rawEvents.slice(0, 6);
            anyUpdated = true;
          }
        }
      }

      if (contribRes.status === "fulfilled" && contribRes.value.ok) {
        nextContrib = (await contribRes.value.json()) as ContributionPayload;
        anyUpdated = true;
      }

      if (signal?.aborted) return;

      setUser(nextUser);
      setRepos(nextRepos);
      setTotalStars(nextTotalStars);
      setEvents(nextEvents);
      setContributions(nextContrib);

      if (nextContrib?.total) {
        const yrs = Object.keys(nextContrib.total).sort((a, b) => Number(b) - Number(a));
        if (yrs.length) setSelectedYear((prev) => (prev && yrs.includes(prev) ? prev : yrs[0]));
      }

      if (anyUpdated) {
        const now = Date.now();
        setSyncedAt(now);
        writeCache({
          user: nextUser,
          repos: nextRepos,
          totalStars: nextTotalStars,
          events: nextEvents,
          contributions: nextContrib,
          syncedAt: now,
        });
        setNotice(rateLimited ? "GitHub API rate limit reached — showing available cached data." : null);
      } else if (rateLimited) {
        setNotice("GitHub public API rate limit reached. Please retry in a few minutes.");
      } else if (!nextUser && !nextRepos.length) {
        setNotice("Live GitHub data is temporarily unavailable. Check back shortly.");
      }
    } catch {
      if (signal?.aborted) return;
      setNotice(
        cached
          ? "Network error — displaying last cached snapshot."
          : "Unable to reach GitHub right now."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchAll(false, controller.signal);

    // Periodic live refresh while tab is open and visible (respects cache TTL & rate limits)
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchAll(false, controller.signal);
      }
    }, AUTO_REFRESH_MS);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchAll(false, controller.signal);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      controller.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [fetchAll]);

  const availableYears = useMemo(() => {
    if (!contributions?.total) return [];
    return Object.keys(contributions.total).sort((a, b) => Number(b) - Number(a));
  }, [contributions]);

  const activeYear = selectedYear || availableYears[0] || String(new Date().getFullYear());

  const yearDays = useMemo(() => {
    if (!contributions?.contributions) return [];
    return contributions.contributions.filter((d) => d.date.startsWith(`${activeYear}-`));
  }, [contributions, activeYear]);

  const yearTotal = contributions?.total?.[activeYear];
  const { weeks, monthLabels } = useMemo(() => buildCalendarWeeks(yearDays), [yearDays]);

  const syncedLabel = useMemo(() => {
    if (!syncedAt) return null;
    return new Date(syncedAt).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [syncedAt]);

  return (
    <Section id="github" word="GITHUB">
      {/* Portfolio-Consistent Heading */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-ember-500 shadow-[0_0_10px_rgba(255,106,0,0.65)]" aria-hidden />
            <span className="h-px w-8 bg-gradient-to-r from-ember-500 via-ember-500/60 to-transparent" aria-hidden />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ember-400">
              Open Source
            </span>
          </div>

          <h2 className="font-display text-huge uppercase leading-[1.02] text-white">
            GitHub <span className="text-ember-500 text-glow">Activity</span>.
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
            Live public profile metrics, contribution calendar, and recently updated repositories
            synced directly from GitHub.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchAll(true)}
          disabled={refreshing}
          className="inline-flex shrink-0 self-start sm:self-auto items-center gap-2 rounded-full border border-white/15 bg-[#0B1118]/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition hover:border-ember-500/60 hover:text-ember-300 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-ember-400 ${refreshing ? "animate-spin" : ""}`} />
          <span>{refreshing ? "Syncing…" : "Refresh"}</span>
        </button>
      </motion.div>

      {/* Graceful notice if rate-limited or offline */}
      {notice && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/[0.08] px-3.5 py-2 text-xs text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
          <span>{notice}</span>
        </div>
      )}

      {/* Main 2-Column Dashboard */}
      <div className="mt-7 grid gap-4 lg:grid-cols-[330px_1fr] xl:grid-cols-[360px_1fr]">
        {/* LEFT PANEL — GitHub Profile Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1118]/92 p-5 backdrop-blur-xl shadow-[0_20px_54px_rgba(0,0,0,0.5)] transition-colors hover:border-ember-500/35"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-ember-500/[0.1] blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/45 to-transparent" aria-hidden />

          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active on GitHub
              </span>
              <FaGithub className="h-5 w-5 text-white/45" aria-hidden />
            </div>

            {loading ? (
              <div className="mt-5 flex items-center gap-3.5 animate-pulse">
                <div className="h-14 w-14 rounded-full bg-white/[0.07]" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 rounded bg-white/[0.08]" />
                  <div className="h-3 w-24 rounded bg-white/[0.05]" />
                </div>
              </div>
            ) : (
              <div className="mt-5 flex items-center gap-3.5">
                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={`${user.name || user.login} GitHub avatar`}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 rounded-full border border-ember-500/40 object-cover shadow-[0_0_20px_rgba(255,106,0,0.2)]"
                  />
                ) : (
                  <div className="grid h-14 w-14 place-items-center rounded-full border border-ember-500/40 bg-ember-500/15 font-display text-lg text-ember-400">
                    AA
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="truncate font-display text-xl uppercase leading-tight text-white">
                    {user?.name || GITHUB_USERNAME}
                  </h3>
                  <a
                    href={user?.html_url || GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ember-400 transition-colors hover:text-white"
                  >
                    @{user?.login || GITHUB_USERNAME}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Real Public Stats */}
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center">
                <Code2 className="mx-auto h-3.5 w-3.5 text-ember-400" />
                <div className="mt-1.5 font-display text-xl text-white">
                  {loading ? "…" : user ? user.public_repos : "—"}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                  Public Repos
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center">
                <Users className="mx-auto h-3.5 w-3.5 text-ember-400" />
                <div className="mt-1.5 font-display text-xl text-white">
                  {loading ? "…" : user ? user.followers : "—"}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                  Followers
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center">
                <Star className="mx-auto h-3.5 w-3.5 text-amber-400" />
                <div className="mt-1.5 font-display text-xl text-white">
                  {loading ? "…" : typeof totalStars === "number" ? totalStars : "—"}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                  Total Stars
                </div>
              </div>

              <div className="rounded-xl border border-ember-500/20 bg-ember-500/[0.05] p-3 text-center">
                <GitCommitHorizontal className="mx-auto h-3.5 w-3.5 text-ember-400" />
                <div className="mt-1.5 font-display text-xl text-ember-400">
                  {loading ? "…" : typeof yearTotal === "number" ? yearTotal : "—"}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-white/50">
                  {activeYear} Contribs
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
            <a
              href={user?.html_url || GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ember inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-black"
            >
              <span>Explore GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => fetchAll(true)}
              disabled={refreshing}
              aria-label="Sync GitHub data"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/[0.03] text-white/75 transition hover:border-ember-500/50 hover:text-ember-300 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          </div>
        </motion.div>

        {/* RIGHT PANEL — Contribution Calendar Heatmap */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReduced
              ? { duration: 0.01 }
              : { duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1118]/92 p-5 backdrop-blur-xl shadow-[0_20px_54px_rgba(0,0,0,0.5)] transition-colors hover:border-ember-500/35"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/45 to-transparent" aria-hidden />

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg uppercase tracking-wide text-white sm:text-xl">
                {loading
                  ? "Loading contributions…"
                  : typeof yearTotal === "number"
                  ? `${yearTotal.toLocaleString()} contributions in ${activeYear}`
                  : "Contribution Calendar"}
              </h3>
              <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-white/45">
                <Clock className="h-3 w-3 text-ember-400/80" />
                {syncedLabel
                  ? `Last synced ${syncedLabel} · Auto-refreshes every 10m`
                  : "Public GitHub activity"}
              </p>
            </div>

            {/* Dynamic Year Selector */}
            {availableYears.length > 0 && (
              <div className="flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#060C14] p-1">
                {availableYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                      yr === activeYear
                        ? "bg-ember-500 text-black shadow-[0_0_12px_rgba(255,106,0,0.35)]"
                        : "text-white/55 hover:text-white"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Heatmap Grid */}
          <div className="relative mt-4 overflow-x-auto pb-2 [scrollbar-color:rgba(255,106,0,0.4)_transparent] [scrollbar-width:thin]">
            {loading ? (
              <div className="h-[136px] w-full animate-pulse rounded-xl bg-white/[0.03]" />
            ) : weeks.length === 0 ? (
              <div className="flex h-[136px] items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.02] text-xs text-white/45">
                Contribution data is currently unavailable for {activeYear}.
              </div>
            ) : (
              <div className="inline-block min-w-full">
                {/* Month Labels */}
                <div className="mb-1.5 ml-8 flex text-[9px] font-mono text-white/45" style={{ width: `${weeks.length * 14}px` }}>
                  {monthLabels.map((m, idx) => {
                    const nextCol = monthLabels[idx + 1]?.col ?? weeks.length;
                    const spanPx = Math.max(24, (nextCol - m.col) * 14);
                    return (
                      <span key={`${m.label}-${m.col}`} style={{ width: `${spanPx}px` }} className="shrink-0">
                        {m.label}
                      </span>
                    );
                  })}
                </div>

                {/* Weekday labels + 7xN grid */}
                <div className="flex items-start gap-2">
                  <div className="flex flex-col gap-[3px] pt-[1px] font-mono text-[9px] leading-[11px] text-white/40 w-6 shrink-0">
                    <span className="h-[11px]" />
                    <span className="h-[11px]">Mon</span>
                    <span className="h-[11px]" />
                    <span className="h-[11px]">Wed</span>
                    <span className="h-[11px]" />
                    <span className="h-[11px]">Fri</span>
                    <span className="h-[11px]" />
                  </div>

                  <div className="flex gap-[3px]">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.map((day, dIdx) =>
                          day ? (
                            <motion.div
                              key={day.date}
                              initial={prefersReduced ? false : { opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true, amount: 0.1 }}
                              transition={{
                                duration: prefersReduced ? 0.01 : 0.28,
                                delay: prefersReduced ? 0 : Math.min(wIdx * 0.006, 0.3),
                              }}
                              onMouseEnter={(e) => {
                                const r = e.currentTarget.getBoundingClientRect();
                                setHovered({ day, x: r.left + r.width / 2, y: r.top });
                              }}
                              onMouseLeave={() => setHovered(null)}
                              aria-label={`${day.count} contributions on ${day.date}`}
                              className="h-[11px] w-[11px] rounded-[2.5px] border border-white/[0.03] transition-transform duration-150 hover:scale-125 hover:border-white/50"
                              style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                            />
                          ) : (
                            <span key={`empty-${wIdx}-${dIdx}`} className="h-[11px] w-[11px]" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Less -> More Legend */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-[10px] font-mono text-white/45">
            <span>Hover any cell for exact daily count</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="h-[10px] w-[10px] rounded-[2px] border border-white/[0.05]"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fixed Hover Tooltip */}
      {hovered && (
        <div
          className="pointer-events-none fixed z-[900] -translate-x-1/2 -translate-y-full rounded-lg border border-ember-500/40 bg-[#070C14]/96 px-2.5 py-1.5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.7)] backdrop-blur-md"
          style={{ left: hovered.x, top: hovered.y - 8 }}
        >
          <div className="font-mono text-[10px] font-semibold text-ember-400">
            {hovered.day.count} contribution{hovered.day.count === 1 ? "" : "s"}
          </div>
          <div className="font-mono text-[9px] text-white/70">
            {formatExactDate(hovered.day.date)}
          </div>
        </div>
      )}

      {/* Recently Updated Repositories */}
      <div className="mt-10">
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ember-400">
            Live from GitHub
          </span>
          <h3 className="mt-1 font-display text-2xl uppercase tracking-wide text-white sm:text-3xl">
            Recently Updated Repositories
          </h3>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[148px] animate-pulse rounded-xl border border-white/[0.07] bg-[#0B1118]/75 p-4"
              />
            ))}
          </div>
        ) : repos.length === 0 ? (
          <div className="rounded-xl border border-white/[0.07] bg-[#0B1118]/75 p-6 text-center text-xs text-white/50">
            No public repositories available right now.{" "}
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember-400 underline hover:text-white"
            >
              Visit GitHub directly
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {repos.map((repo, idx) => {
              const langColor = repo.language ? LANG_COLORS[repo.language] || "#FF6A00" : null;
              return (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { duration: 0.36, delay: Math.min(idx * 0.04, 0.25), ease: [0.22, 1, 0.36, 1] }
                  }
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B1118]/92 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ember-500/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.55),0_0_22px_rgba(255,106,0,0.1)]"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />

                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate font-display text-base uppercase tracking-wide text-white transition-colors group-hover:text-ember-400">
                        {repo.name}
                      </h4>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-400" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-white/55">
                      {repo.description || "Repository hosted on GitHub."}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-white/50">
                    <div className="flex items-center gap-2.5">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1 text-white/75">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: langColor ?? "#FF6A00" }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400/80" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3 text-white/40" />
                        {repo.forks_count}
                      </span>
                    </div>
                    <span className="text-[9.5px] text-white/40">
                      {formatRelativeTime(repo.pushed_at || repo.updated_at)}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Public Activity (commits, pushes, stars, PRs, repo events) */}
      {!loading && events.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <Radio className="h-3.5 w-3.5 text-ember-400" aria-hidden />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
              Recent Public Activity
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => {
              const info = describeGitHubEvent(ev);
              const repoUrl = `https://github.com/${ev.repo.name}`;
              return (
                <a
                  key={ev.id}
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0B1118]/88 px-3.5 py-2.5 transition-colors hover:border-ember-500/40"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-ember-400">
                    {info.kind === "commit" && <GitCommitHorizontal className="h-3.5 w-3.5" />}
                    {info.kind === "star" && <Star className="h-3.5 w-3.5 text-amber-400" />}
                    {info.kind === "pr" && <GitPullRequest className="h-3.5 w-3.5" />}
                    {info.kind === "member" && <UserPlus className="h-3.5 w-3.5" />}
                    {info.kind === "repo" && <Code2 className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11px] font-medium text-white/90 group-hover:text-ember-300">
                        {info.label}
                      </span>
                      <span className="shrink-0 font-mono text-[9.5px] text-white/40">
                        {formatRelativeTime(ev.created_at)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-white/50">
                      {info.detail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </Section>
  );
}
