/**
 * Verified Google Cloud Arcade & Skills Boost Data
 * Source: https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a
 * Fetched: 2026-12-24
 *
 * Profile Owner Note: The linked public profile belongs to "ARITRA ADAK".
 * Total Profile Points (2485) reflect ALL Google Skills profile activity — not Arcade-only points.
 */

export type ArcadeGameType =
  | "Base Camp"
  | "Trail"
  | "Voyage"
  | "Adventure"
  | "Simulator"
  | "Re-Trail"
  | "Special Game";

export type ArcadeGameBadge = {
  id: string;
  title: string;
  gameType: ArcadeGameType;
  earnedDate: string;
  imageUrl: string;
  badgeUrl: string;
  description: string;
  verificationNote: string;
};

export type CloudSkillBadgeItem = {
  id: string;
  title: string;
  category: string;
  earnedDate: string;
  imageUrl: string;
  badgeUrl: string;
};

export const ARCADE_PROFILE = {
  url: "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a",
  profileOwner: "ARITRA ADAK",
  league: "Gold League",
  totalPoints: 2485,
  totalProfileBadges: 106,
  arcadeGameCount: 13,
  skillBadgeCount: 93,
  verifiedDate: "Dec 24, 2026",
} as const;

export const ARCADE_GAMES: ArcadeGameBadge[] = [
  {
    "id": "26934414",
    "title": "Arcade Re-Trail: Vaults & Vectors",
    "gameType": "Re-Trail",
    "earnedDate": "Aug 18, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/iAUPykYUheJoZUrArdzblTqFRmY%2Fu6HCGgLoH1KH8fM%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26934414",
    "description": "Google Cloud Arcade Re-Trail module focused on storage security, object management, and Cloud Storage operations via console and CLI.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "26421272",
    "title": "Spans and Plans",
    "gameType": "Special Game",
    "earnedDate": "Aug 8, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Jioool06BY9N7VfNQkvQkZ9Erh0XjxG8zdPQxJz5eDo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26421272",
    "description": "Verified Google Cloud Arcade seasonal game badge focused on planning and tracking hands-on cloud labs (1 Arcade Point; expired seasonal module).",
    "verificationNote": "Verified as a Google Cloud Arcade seasonal game badge (1 Arcade Point; expired)."
  },
  {
    "id": "26397524",
    "title": "Arcade Simulator: Network Security Engineer",
    "gameType": "Simulator",
    "earnedDate": "Aug 7, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/tfve7xMaebsownBg5sa8CUfJgurTxKMJ7TbxIlm1tec%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26397524",
    "description": "Role-based Google Cloud Arcade simulator testing practical cloud networking, firewalls, and security configurations.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "26386769",
    "title": "Arcade Voyage: Google Sheets",
    "gameType": "Voyage",
    "earnedDate": "Aug 7, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Ie4tsDxtDbDOeTKXiHcPHPJwqFTA6xS9vv8sGpnU8zQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26386769",
    "description": "Google Cloud Arcade Voyage module centered on Google Sheets productivity and collaborative workspace labs.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "26381330",
    "title": "Arcade Adventure: Data Vault",
    "gameType": "Adventure",
    "earnedDate": "Aug 7, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/ANWlnJBKahtIS3eQv7YxmnmJkhWYc3VSUheHu1TOpBY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26381330",
    "description": "Google Cloud Arcade Adventure focused on data protection, governance, and secure cloud storage workflows.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "26285069",
    "title": "Arcade Trail: Cloud Delivery Systems",
    "gameType": "Trail",
    "earnedDate": "Aug 4, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/s3e1UZHazecZsWuyxDItQZQcaqADNVdemWghibCfeEQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26285069",
    "description": "Google Cloud Arcade Trail covering application delivery and cloud deployment fundamentals on Google Cloud.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "26255609",
    "title": "Arcade Base Camp August 2026",
    "gameType": "Base Camp",
    "earnedDate": "Aug 3, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Bp281hmVeuAOGo4f2jcJSghF2De99fWbcHcrGgBM5Sg%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26255609",
    "description": "Monthly Google Cloud Arcade Base Camp entry-level challenge track for August 2026.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "25717930",
    "title": "Safe Spaces",
    "gameType": "Special Game",
    "earnedDate": "Jul 20, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/hTa6j2HXNRR2X1a00Gwd%2BQQ9sMOlAvYd%2BP4%2BmTlcUkY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25717930",
    "description": "Verified Google Cloud Arcade seasonal challenge badge covering cloud security, compliance, and access-control labs (1 Arcade Point; expired seasonal module).",
    "verificationNote": "Verified as a Google Cloud Arcade seasonal game badge (1 Arcade Point; expired)."
  },
  {
    "id": "25680754",
    "title": "Arcade Simulator: Data Mesh Architect",
    "gameType": "Simulator",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/CgRBQEUg7YhxATsCkLKSbBscILvZP2S09yOmIJNnw%2Bk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25680754",
    "description": "Role-based Google Cloud Arcade simulator focused on data mesh architecture and catalog governance patterns.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "25670823",
    "title": "Arcade Adventure: Low-Code Development",
    "gameType": "Adventure",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/KtdOPfym2Rxb9FB9xohg2oddAb9%2FQSQ2BKThxhesMmI%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25670823",
    "description": "Google Cloud Arcade Adventure exploring rapid low-code application development on Google Cloud.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "25661534",
    "title": "Arcade Trail: Google Workspace Administration",
    "gameType": "Trail",
    "earnedDate": "Jul 18, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/SvjRrwcuQgvvF3lyFisnTEe%2Bcn0qmZ%2F43k4QxEfNsCk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25661534",
    "description": "Google Cloud Arcade Trail covering core Google Workspace administration labs and configuration tasks.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "25640531",
    "title": "Arcade Base Camp July 2026",
    "gameType": "Base Camp",
    "earnedDate": "Jul 18, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/kPOkdinL49CRqi6oozKKPh%2BvEVbmSQFCPxEQ2uyELSQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25640531",
    "description": "Monthly Google Cloud Arcade Base Camp entry-level challenge track for July 2026.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  },
  {
    "id": "25605787",
    "title": "Arcade Voyage: Cloud Storage and Data Governance",
    "gameType": "Voyage",
    "earnedDate": "Jul 17, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/8dGmseGjCIyIyNoj15n9eJHr6x9yFovfLRDkVVuqP7Y%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25605787",
    "description": "Google Cloud Arcade Voyage module combining Cloud Storage workflows with data governance fundamentals.",
    "verificationNote": "Directly titled Google Cloud Arcade badge on public profile."
  }
];

export const CLOUD_SKILL_BADGES: CloudSkillBadgeItem[] = [
  {
    "id": "27451415",
    "title": "Develop Your Google Cloud Network",
    "category": "Networking",
    "earnedDate": "Aug 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/1W491MLsCade2Tehi6mQSwcQz3XfbGpJNTGHAhlvHdU%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/27451415"
  },
  {
    "id": "27450468",
    "title": "Design and Implement Network Security in Google Cloud",
    "category": "Security & IAM",
    "earnedDate": "Aug 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/VuSS6vgk4F1VOychJIqZo2n3WuxMxJE9QPALR7U6W1k%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/27450468"
  },
  {
    "id": "27449617",
    "title": "Use Agent Skills with Multi-Agent Systems",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/nxiI0vKNdk5qGd060igE7L9%2BjOzBBLVl4o3h0y1qrsg%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/27449617"
  },
  {
    "id": "26768516",
    "title": "Explore Generative AI in Agent Platform",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 14, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/93oxTTP4eA9mlPV5pq4suSPVJLXtncOFGkeB6SNe2Yk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26768516"
  },
  {
    "id": "26733628",
    "title": "Deploy and Manage Apigee X",
    "category": "Networking",
    "earnedDate": "Aug 13, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/rk3QW%2BIQBvOT2X7UPMKOarYMkfYKY0%2FQMPNxVeAX8xo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26733628"
  },
  {
    "id": "26726736",
    "title": "Enhance Gemini Model Capabilities",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 13, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/StAhig%2BytsltTE7gDK3pU6N0rkWmtnf6rD9Bi7Ce7Gw%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26726736"
  },
  {
    "id": "26723871",
    "title": "Use Machine Learning APIs on Google Cloud",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 13, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/GLfVO7bmeMcfYC8AI8NBW8gnMmpYHel4EFovC6enUio%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26723871"
  },
  {
    "id": "26706353",
    "title": "Analyze and Reason on Multimodal Data with Gemini",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 13, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/AZJbi8poe3KHoyFmB7R5Kqj0M1sSw%2FJDEXxhrCIctIE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26706353"
  },
  {
    "id": "26662097",
    "title": "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 12, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/6BsqUOUXxfsOsOnyGhmWZTLm8oeirbhouEDXPLAYnew%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26662097"
  },
  {
    "id": "26660233",
    "title": "Develop Serverless Applications on Cloud Run",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 12, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/yNA4RgclBVGt13aVdxqlbEXb7SvfevzNOeYs92iS7Hw%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26660233"
  },
  {
    "id": "26657975",
    "title": "Build Global and Regional Load Balancing Solutions",
    "category": "Networking",
    "earnedDate": "Aug 12, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/53TzMPR9aMqAFt5Lav%2FyiJOn%2BV6YTp3t7WEleVASTDE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26657975"
  },
  {
    "id": "26654766",
    "title": "Create and Manage Cloud SQL for PostgreSQL Instances",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 12, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/h8UA3Jbe5LXXiTTIGYPs6ZSydKrodjsO6RJRw5%2FR680%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26654766"
  },
  {
    "id": "26606301",
    "title": "Prepare Data for Looker Dashboards and Reports",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Y1utS8t3HsD0rKQFkuRqzzC6CADz17KaWv5gWbqJljY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26606301"
  },
  {
    "id": "26600907",
    "title": "Implement DevOps Workflows in Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/UW%2BzrwuKyhC3eO%2BN%2BytvfwyswbggIKlMDUKE5GDY6Hc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26600907"
  },
  {
    "id": "26598698",
    "title": "Set Up a Google Cloud Network",
    "category": "Networking",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2FxRncr1QAR2l%2FDyKKwn9AAUVjQ73IjUtwlm3BoCV1FU%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26598698"
  },
  {
    "id": "26595298",
    "title": "Integrate BigQuery Data and Google Workspace using Apps Script",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/PWrgdfhYPRi%2BC2jMkG7%2BXApLiDL8XHorA1rQ8QkRM10%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26595298"
  },
  {
    "id": "26594540",
    "title": "Implement Sensitive Data Protection on Google Cloud",
    "category": "Security & IAM",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/wkWJ0ZqoTzH9WptVKFbAwmJhbah%2B7SGzLw0ySDKNjSE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26594540"
  },
  {
    "id": "26593830",
    "title": "Automate Data Capture at Scale with Document AI",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 11, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/exoUI6uW0SBz2t9016%2BlsCIi4jprYvGJU1KyoyOgisc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26593830"
  },
  {
    "id": "26528719",
    "title": "Using the Google Cloud Speech API",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 10, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/sugwT79SbI2u2hS9K4Pxd%2FXn7aFbHvZhTPhy4LaCMQg%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26528719"
  },
  {
    "id": "26527651",
    "title": "Create a Secure Data Lake on Cloud Storage",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 10, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/hL2bLB1QfL80B7nlpgiKM1VSvW4bfjfCZMg8n8P1hSo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26527651"
  },
  {
    "id": "26525231",
    "title": "Implement Cloud Storage and Data Protection Solutions",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 10, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Wd86cQw9UwhtybfUCT3vGjex0P7VdpgWbmbkm%2FNIdO4%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26525231"
  },
  {
    "id": "26454292",
    "title": "Kickstarting Application Development with Gemini Code Assist",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/1Sb5hVLDMPyRbwJTLMwbJQnDemCVgzS7LSld6YgBhUk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26454292"
  },
  {
    "id": "26452218",
    "title": "Build a Smart Cloud Application with Vibe Coding and MCP",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/z9bzy3p7KL1CvhBCR9dBz4tdGDy7%2BdQOM%2BGxXQRGePY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26452218"
  },
  {
    "id": "26449099",
    "title": "Develop AI-Powered Prototypes in Google AI Studio",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/XemqcUvTQE65dglOn1zBWtA5uhoWQulCF%2BY82SW%2FnjA%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26449099"
  },
  {
    "id": "26445615",
    "title": "Prompt Design in Agent Platform",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/iU5O84A8jz9GlTb3jxMCX172rSDU8KnRVw6Rd5yJs3Q%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26445615"
  },
  {
    "id": "26444118",
    "title": "Build Real World AI Applications with Gemini and Imagen",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2Bmecg9qpw1KC7TdvTfiu24QxstL5mbXW2jCt1WtPPyI%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26444118"
  },
  {
    "id": "26443449",
    "title": "Secure Lakehouse Data",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/CNcT7ezXSyoEtWiY3x3aMfDGf%2FNKLr438ZEAcOb8h9I%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26443449"
  },
  {
    "id": "26442945",
    "title": "Enrich Metadata and Discovery of Lakehouse Data",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 9, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Q65ULMvSSs5Pzk8OZzjVHi6aToHCWXqebjR0bJOJdSY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26442945"
  },
  {
    "id": "26434638",
    "title": "Create and Manage AlloyDB Instances",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 8, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Ot1PEkpVV%2BDpIsueu6ivQuIu99h6Hb3Y9ocxyC9vJAc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26434638"
  },
  {
    "id": "26432981",
    "title": "Develop with Apps Script and AppSheet",
    "category": "Workspace & Apps",
    "earnedDate": "Aug 8, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/WUI%2BxvmLhj0U4q2%2BG6Ec%2Bt5OpG8GoHQ%2FI2ONuFjKSlE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26432981"
  },
  {
    "id": "26429945",
    "title": "Privileged Access with IAM",
    "category": "Security & IAM",
    "earnedDate": "Aug 8, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/rkz0zAOfJFxDCvn9CtoqPGSjRuZpXdT3gtvaKGfcf7I%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26429945"
  },
  {
    "id": "26397527",
    "title": "Connecting Cloud Networks with NCC",
    "category": "Networking",
    "earnedDate": "Aug 7, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Y0Bg%2FY1trEfF5%2FwE6ByOpoQbSFoZzhKA4AzWbVuBFmY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26397527"
  },
  {
    "id": "26241419",
    "title": "Monitoring in Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Aug 3, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/6b1HAqO0MPg%2F0awR9UdKAUgzrfl9qmnty1cjI2NcPNU%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26241419"
  },
  {
    "id": "26217757",
    "title": "Google DeepMind: Train A Small Language Model",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2BoWdm%2FHzI%2FCAdbH%2BVisNVqZNrjaLwl24mARfInT99b0%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26217757"
  },
  {
    "id": "26213306",
    "title": "Implement Multimodal Vector Search with BigQuery",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/ptFjKJhCElCLWeQv%2BT%2F%2Bquj23pUL5YzWprpljt6ceJ0%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26213306"
  },
  {
    "id": "26213007",
    "title": "Protect Cloud Traffic with Chrome Enterprise Premium Security",
    "category": "Security & IAM",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/XPJTvBC16tGtqvnsnQzjpBs6WwPMTEo%2FptFlQ%2BMBiHg%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26213007"
  },
  {
    "id": "26212661",
    "title": "Implement Event-Driven Messaging and Automation Workflows",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/N%2BxUAUCI22RMSyUybS%2BNuGwQo7kggIF2ncKAD%2BsqBeU%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26212661"
  },
  {
    "id": "26212147",
    "title": "Develop Gen AI Apps with Gemini and Streamlit",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/ZaUtzy2w6NpcrVvZPjVCN0rqg07LLUMK6MzhXHc6TCI%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26212147"
  },
  {
    "id": "26211311",
    "title": "Configure Service Accounts and IAM Roles for Google Cloud",
    "category": "Security & IAM",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/I1TlsJ7q%2BHAYAI14j1n1efZUJjzOX30ktybTOXCXTQE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26211311"
  },
  {
    "id": "26210899",
    "title": "Implement Speech and Language Solutions with Pre-trained APIs",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/W%2FApgdYs%2Bn4QOYhy42XW40XtBAuCpET%2FsIo2XoBiDEo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26210899"
  },
  {
    "id": "26210341",
    "title": "Analyze Sentiment with Natural Language API",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/IwoV5yIJ1i3GJ%2BULEbrXtiv%2BhXE3wV9QFTLOd8R3DSo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26210341"
  },
  {
    "id": "26209518",
    "title": "The Basics of Google Cloud Compute",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/9lB99Ij%2BMz%2FyOV0484V995beQHBMMCw0kimBFfZVtcM%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26209518"
  },
  {
    "id": "26209345",
    "title": "Analyze Images with the Cloud Vision API",
    "category": "Generative AI & ML",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Vs%2FtJZhYzE6dd3YNzb6wUuDBOe2n1LLSlR%2FKyP9U4RA%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26209345"
  },
  {
    "id": "26207331",
    "title": "Analyze Speech and Language with Google APIs",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/UqdvMapFoKWHIN%2BjDV596PzFC3RIs4y8rNIAx3zPxzs%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26207331"
  },
  {
    "id": "26207131",
    "title": "Build Event-Driven Applications with Eventarc",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/DyDpXxEyGg%2BAfTsXk1gjJ5gOHd74IicKsGE1fgQBuG8%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26207131"
  },
  {
    "id": "26206964",
    "title": "Deploy and Manage Applications on Google App Engine",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/5AR%2Fb6%2Fl0WzsY2Prm%2BKu74NK9ZmWBTsq3N7b1MXmaeQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26206964"
  },
  {
    "id": "26206733",
    "title": "Streaming Analytics into BigQuery",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/U99MhyBHoka0AV8iYmkXoJFDBlAYXVhtfjmrdFhRsKw%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26206733"
  },
  {
    "id": "26203549",
    "title": "Deploy and Secure Serverless APIs with API Gateway",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/71CMWruZ74IKhS8Q%2FXNVGvByPOttBK9%2BZj4VaiE59PQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26203549"
  },
  {
    "id": "26203287",
    "title": "Store, Process, and Manage Data on Google Cloud - Console",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2FQCXEzViv64XY8tyFtMCHw7onppQaikKcCSnSEFbay0%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26203287"
  },
  {
    "id": "26203190",
    "title": "Analyze BigQuery Data in Connected Sheets",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 2, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/t9dqycKsjvFNl4cstZfSxr2eH65dyfh0rr7ZEowcePI%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26203190"
  },
  {
    "id": "26202895",
    "title": "Monitor and Manage Google Cloud Resources",
    "category": "DevOps & SRE",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/dSzcOHc5i7AVZjqeohkKEpof%2BT%2B%2F5fCFS%2BoGTCB1Dek%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26202895"
  },
  {
    "id": "26189173",
    "title": "Store, Process, and Manage Data on Google Cloud - Command Line",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/783H7sxhnPI3cJvBYoGwsGSFc2w46bdlMMZrDDuzcRM%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26189173"
  },
  {
    "id": "26188762",
    "title": "Build Google Cloud Infrastructure for AWS Professionals",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/xkhBYIFqjTNxQfdaHUTQs%2BixUnkzTd5%2FDbgHmmWAEoc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26188762"
  },
  {
    "id": "26187857",
    "title": "Create and Manage Bigtable Instances",
    "category": "Cloud Infrastructure",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/uk7ZUo5ZvLhTLPGRNjDfAlgLdEH8I8sZtuxvIOUBn5w%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26187857"
  },
  {
    "id": "26187341",
    "title": "Implement CI/CD Pipelines on Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/y0ljecuLROGjvQ8c%2FF44IcE6K3QztUCKZM3rbXHl9ew%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26187341"
  },
  {
    "id": "26186817",
    "title": "Use Functions, Formulas, and Charts in Google Sheets",
    "category": "Workspace & Apps",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/0G14HiieShpIQWSv%2Fmz%2FHONOtEtCljUWKGMYyfEnsC4%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26186817"
  },
  {
    "id": "26186411",
    "title": "Create and Manage Cloud Spanner Instances",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/evdyXTK%2B7bFYY0CtRYIuU%2FNx4a0TW06vwiIjxVcKYMY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26186411"
  },
  {
    "id": "26185695",
    "title": "Perform Predictive Data Analysis in BigQuery",
    "category": "Data & BigQuery",
    "earnedDate": "Aug 1, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/HEzAuQBpxv%2Fhl%2BZ5GYdhQbcMiSvHGTPo4olJ3oGCZ5c%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26185695"
  },
  {
    "id": "26176422",
    "title": "Manage Data Models in Looker",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/RsPaPRhQGncKX%2FwsgqXFQ6uLP6FJyAQBuuDIu0suG24%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26176422"
  },
  {
    "id": "26152802",
    "title": "Develop and Secure APIs with Apigee X",
    "category": "Networking",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/fKF%2BJtakZ5RXD%2Fm%2Bk6%2BM%2BUi0J4th2U9FSC2resWA1X0%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26152802"
  },
  {
    "id": "26150489",
    "title": "Build LookML Objects in Looker",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/6LkKzPShpLU5g593%2Br4o03tKvKyCi%2FyAZxyfnq%2B4o3w%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26150489"
  },
  {
    "id": "26149691",
    "title": "Develop Serverless Apps with Firebase",
    "category": "Workspace & Apps",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/O7gqYsPx7H7%2B9Ef%2B6pSk6gqAlzWIeDBHBx5EXfGziVU%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26149691"
  },
  {
    "id": "26149195",
    "title": "Implement Cloud Security Fundamentals on Google Cloud",
    "category": "Security & IAM",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/xira2p%2F3wlj6940tZP0W54GdMCwP144nYckzIpKbajY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26149195"
  },
  {
    "id": "26148649",
    "title": "Create ML Models with BigQuery ML",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/N7YJ6ts7amzUsmbeFYSW4Pjxrbnf3%2BEp0GJ6Q9zRiHE%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26148649"
  },
  {
    "id": "26147861",
    "title": "Monitor and Log with Google Cloud Observability",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/y%2BTesuIvsKnrFb3Xtfp47Cu%2Fx%2FoX1YEXD0y%2Fs%2BPNRak%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26147861"
  },
  {
    "id": "26147243",
    "title": "Engineer Data for Predictive Modeling with BigQuery ML",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 31, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/HgMdNWL2DnhrU0%2BqraD5DalA6hI96cknPQ8Oi52nvfQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/26147243"
  },
  {
    "id": "25955392",
    "title": "Build a Secure Google Cloud Network",
    "category": "Networking",
    "earnedDate": "Jul 26, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/6Q5CNdqHERkyXinlT8VGnHRlkvvC7XbVI0jPXG3KmBs%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25955392"
  },
  {
    "id": "25955274",
    "title": "Build a Website on Google Cloud",
    "category": "Cloud Infrastructure",
    "earnedDate": "Jul 26, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/vLbCm9dqTGstk0Ck0nY4zU8Z0ALwJpXi2i4OzMZAMxY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25955274"
  },
  {
    "id": "25955084",
    "title": "Implementing Cloud Load Balancing for Compute Engine",
    "category": "Networking",
    "earnedDate": "Jul 26, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/65Pd0zpjzRHMv49XZZhvHJkbQK2xACKFY1ldTPWsJL8%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25955084"
  },
  {
    "id": "25902746",
    "title": "Set Up an App Dev Environment on Google Cloud",
    "category": "Cloud Infrastructure",
    "earnedDate": "Jul 25, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Je38dFSeXh1I3XpoWJYmQ7%2BRKX6ChB2GaGQweuw0kQI%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25902746"
  },
  {
    "id": "25902318",
    "title": "Prepare Data for ML APIs on Google Cloud",
    "category": "Generative AI & ML",
    "earnedDate": "Jul 25, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/7O4cDMQlvwMCsyn8h5sdo9gQ7Efv9m0n0%2Bg%2Bj523k0I%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25902318"
  },
  {
    "id": "25901658",
    "title": "Deploy Kubernetes Applications on Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 25, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/XEaSHIu5cNECoi%2FM%2Fw30h9DDBXPP9Sdke8OQQPv3gNQ%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25901658"
  },
  {
    "id": "25901256",
    "title": "Monitor Environments with Google Cloud Managed Service for Prometheus",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 25, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/B3CQ6gLV%2FxruudoOFsfPB7HD23bEvuqs0UatrfBBLeA%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25901256"
  },
  {
    "id": "25889515",
    "title": "Deploy Multi-Agent Architectures",
    "category": "Generative AI & ML",
    "earnedDate": "Jul 25, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/qyA9z%2BB5WJRf6tukQXk3BDi60R0gnWyQho9KRTpH2Sc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25889515"
  },
  {
    "id": "25878654",
    "title": "Orchestrate Multi-agent Workflows with Gemini",
    "category": "Generative AI & ML",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/5Ex8C2msJUF%2BDF%2FnKyCze19nMfUf1nB0TVQ42BHtGFk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25878654"
  },
  {
    "id": "25878386",
    "title": "Organize and Govern Data with Knowledge Catalog",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/RirU8RWY5PjdV0EU8bdob75oXyFU52Jyf%2FdRH6hC3Nc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25878386"
  },
  {
    "id": "25871277",
    "title": "Migrate MySQL Data to Cloud SQL Using Database Migration Service",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/ZYB8iTu6wZAMMbhv9prMXx9UCXaY5iamGUR%2FFMsMEpk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25871277"
  },
  {
    "id": "25869256",
    "title": "Implement Cloud Collaboration and Productivity Workflows",
    "category": "Workspace & Apps",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/1hOfzEbKFu8crWO%2BKqhe3UhEmTSyjsS3KthogIcZMnk%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25869256"
  },
  {
    "id": "25868721",
    "title": "Share Data Using Google Data Cloud",
    "category": "Cloud Infrastructure",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/t8Eudux9kAj%2BngKmcxbc0QEX7UQ05HM9msixXv0vAi4%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25868721"
  },
  {
    "id": "25867775",
    "title": "Derive Insights from BigQuery Data",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/Gka1cDvFoUpDQmKdCHIM1r5x7%2FOVJuNhrpmYHqRmRRo%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25867775"
  },
  {
    "id": "25866613",
    "title": "Manage Kubernetes in Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 24, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/kv48x9UK42Fqn4QPSyXlXjHwTf75c9YtMBQb2kbVJgc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25866613"
  },
  {
    "id": "25794731",
    "title": "Engineer AI Agents with Agent Development Kit (ADK)",
    "category": "Generative AI & ML",
    "earnedDate": "Jul 22, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2BAXzPvUS2QGQ3%2FJ110CkbHpVVR7n8ld7FqtcCEI4zms%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25794731"
  },
  {
    "id": "25793487",
    "title": "Create Your First Gemini Application",
    "category": "Generative AI & ML",
    "earnedDate": "Jul 22, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2FoLo60xg2CMZB%2BWs7JLFlQhAVVn7ZXEVsiHws3APcHY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25793487"
  },
  {
    "id": "25718551",
    "title": "Build a Data Mesh with Knowledge Catalog",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 20, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/57Km4VtqMZ1aNHtmNLCkRTas4r0vcu7f%2BlQvUO9epME%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25718551"
  },
  {
    "id": "25718536",
    "title": "Build a Data Warehouse with BigQuery",
    "category": "Data & BigQuery",
    "earnedDate": "Jul 20, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/PUSiCmSF%2Bb3bUaIYgmjZAxsxo0ALtju8g3OMu9MR8Fw%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25718536"
  },
  {
    "id": "25718435",
    "title": "Optimize Costs for Google Kubernetes Engine",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 20, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/HericulAgqoO5iEbCxvzeXLJiX%2F4r9KeW3xrI9AKXHw%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25718435"
  },
  {
    "id": "25713726",
    "title": "Mitigate Threats and Vulnerabilities with Security Command Center",
    "category": "Security & IAM",
    "earnedDate": "Jul 20, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/aM1mN0gSEvrDIrNI62BU5QPavPuCk%2Fi3jLHBRc31ZTc%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25713726"
  },
  {
    "id": "25681458",
    "title": "Build Serverless Applications with Cloud Run Functions",
    "category": "Cloud Infrastructure",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2Ff3SH1GNwC%2FfixyFGKxWzLPoCWJaYgPIZn9VFiePj6Q%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681458"
  },
  {
    "id": "25681442",
    "title": "App Building with AppSheet",
    "category": "Workspace & Apps",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/XquEIaBaj3QxuMhRhkj8KVCID36E5dhww1MDqsGTz8M%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681442"
  },
  {
    "id": "25681413",
    "title": "Secure Software Delivery",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/wPsKX9ooPyDhRzoyLxsCaz5VW%2B7hof8T9Qo0j5%2BRIG4%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681413"
  },
  {
    "id": "25681401",
    "title": "Build Infrastructure with Terraform on Google Cloud",
    "category": "DevOps & SRE",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/V5hy7oPDiKov68Q4kTcuuA%2BMHNMX3Z0my4mncKPPGvY%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681401"
  },
  {
    "id": "25681239",
    "title": "Use APIs to Work with Cloud Storage",
    "category": "Cloud Infrastructure",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/IxQNo3BEvRrPJ7gHFoaeqNT6p9lYF3VojGrMuKzmV5Q%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681239"
  },
  {
    "id": "25681208",
    "title": "Discover and Protect Sensitive Data Across Your Ecosystem",
    "category": "Security & IAM",
    "earnedDate": "Jul 19, 2026 EDT",
    "imageUrl": "https://cdn.qwiklabs.com/%2FDLgYSRx2wyVeNmu3ZJFhu8i8hgut1CW7Rx3nLf6bNM%3D",
    "badgeUrl": "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a/badges/25681208"
  }
];
