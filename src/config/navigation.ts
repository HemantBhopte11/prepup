export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly { label: string; href: string }[];
}

export const ANNOUNCEMENT_CONFIG = {
  badge: "RGPV Live",
  message:
    "RGPV Computer Science Semester 3–5 question banks, diagrams, and 2020–2024 PYQ archive are now live.",
  ctaLabel: "Explore RGPV",
  ctaHref: "/universities/rgpv",
} as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Universities", href: "/universities" },
  { label: "Explorer", href: "/explore" },
  { label: "Subjects", href: "/subjects/cs-303-data-structures" },
  { label: "PYQ Archive", href: "/papers" },
  { label: "Analytics", href: "/analytics" },
  { label: "AI Hub", href: "/ai-assistant" },
] as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Platform",
    links: [
      { label: "Homepage", href: "/" },
      { label: "Explore Universities", href: "/universities" },
      { label: "Academic Explorer", href: "/explore" },
      { label: "Previous-Year Papers", href: "/papers" },
    ],
  },
  {
    heading: "Intelligence",
    links: [
      { label: "Frequency Analytics", href: "/analytics" },
      { label: "AI Study Hub", href: "/ai-assistant" },
      { label: "Natural Search", href: "/ai-assistant" },
      { label: "Global Search", href: "/search" },
    ],
  },
  {
    heading: "Featured Subjects",
    links: [
      { label: "CS-303 · Data Structures", href: "/subjects/cs-303-data-structures" },
      { label: "CS-302 · Discrete Structure", href: "/subjects/cs-302-discrete-structure" },
      { label: "CS-402 · Algorithms (ADA)", href: "/subjects/cs-402-analysis-design-of-algorithms" },
      { label: "CS-502 · DBMS", href: "/subjects/cs-502-database-management-systems" },
    ],
  },
  {
    heading: "Student Portal",
    links: [
      { label: "Student Dashboard", href: "/dashboard" },
      { label: "My Bookmarks", href: "/dashboard/bookmarks" },
      { label: "My Notes", href: "/dashboard/notes" },
      { label: "Profile & Settings", href: "/dashboard/settings" },
    ],
  },
  {
    heading: "PrepUp Workspace",
    links: [
      { label: "Admin Console", href: "/admin" },
      { label: "RGPV Bhopal Catalog", href: "/universities/rgpv" },
      { label: "Design System (Phase 1)", href: "/design-system" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
] as const;
