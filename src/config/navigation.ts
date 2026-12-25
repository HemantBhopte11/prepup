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
  badge: "Phase 1",
  message:
    "PrepUp Design System & Foundation is live — RGPV Computer Science Engineering PYQs coming in Phase 2.",
  ctaLabel: "View Roadmap",
  ctaHref: "#architecture",
} as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Design System", href: "#tokens" },
  { label: "Components", href: "#components" },
  { label: "Universities", href: "#universities", badge: "Phase 2" },
  { label: "PYQ Archive", href: "#pyq-preview", badge: "Phase 2" },
  { label: "Architecture", href: "#architecture" },
] as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Platform",
    links: [
      { label: "Explore Universities", href: "#universities" },
      { label: "Academic Browser", href: "#components" },
      { label: "Previous-Year Papers", href: "#pyq-preview" },
      { label: "Frequency Insights", href: "#pyq-preview" },
    ],
  },
  {
    heading: "Universities",
    links: [
      { label: "RGPV Bhopal", href: "#universities" },
      { label: "Computer Science (CSE)", href: "#universities" },
      { label: "Semester 3 — Data Structures", href: "#pyq-preview" },
      { label: "Request a University", href: "#architecture" },
    ],
  },
  {
    heading: "PrepUp Workspace",
    links: [
      { label: "Brand & Design Tokens", href: "#tokens" },
      { label: "Component Library", href: "#components" },
      { label: "Student Portal (Phase 3)", href: "#architecture" },
      { label: "Admin Console (Phase 4)", href: "#architecture" },
    ],
  },
  {
    heading: "Trust & Standards",
    links: [
      { label: "Historical Frequency Policy", href: "#pyq-preview" },
      { label: "Editorial Verification", href: "#components" },
      { label: "Privacy Policy", href: "#architecture" },
      { label: "Terms of Use", href: "#architecture" },
    ],
  },
] as const;
