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
  { label: "Academic Explorer", href: "/explore" },
  { label: "Subjects", href: "/subjects/cs-303-data-structures" },
  { label: "PYQ Archive", href: "/papers" },
  { label: "Design System", href: "/design-system" },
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
    heading: "Universities",
    links: [
      { label: "RGPV Bhopal", href: "/universities/rgpv" },
      { label: "DAVV Indore (Expanding)", href: "/universities/davv" },
      { label: "AKTU Lucknow (Expanding)", href: "/universities/aktu" },
      { label: "VTU Belagavi (Expanding)", href: "/universities/vtu" },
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
      { label: "Global Search", href: "/search" },
    ],
  },
  {
    heading: "PrepUp Standards",
    links: [
      { label: "Sample Q&A + PDF Export", href: "/questions/q-cs303-avl-rotations" },
      { label: "Design System (Phase 1)", href: "/design-system" },
      { label: "Frequency Methodology", href: "/#frequency-preview" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
] as const;
