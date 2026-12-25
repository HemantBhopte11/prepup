export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  role: string;
  onColor: "light" | "dark";
}

export const BRAND_IDENTITY = {
  name: "PrepUp",
  tagline: "Study Smart. Score Better.",
  description:
    "Exam preparation platform built around verified previous-year question papers, semantic question grouping, and historical frequency insights.",
  heroHeadline: "Prepare Smarter. Score Higher.",
  heroSubheadline:
    "Find previous-year questions, discover frequently asked topics and prepare with exam-ready answers — all in one place.",
} as const;

export const BRAND_COLOR_TOKENS: readonly ColorToken[] = [
  {
    name: "Primary Navy",
    token: "--color-navy",
    hex: "#111B35",
    role: "Primary headings, high-contrast brand blocks, footer surface, and institutional authority.",
    onColor: "light",
  },
  {
    name: "Primary Indigo",
    token: "--color-indigo",
    hex: "#4F46E5",
    role: "Primary CTAs, active navigation states, key interactive highlights, and focus rings.",
    onColor: "light",
  },
  {
    name: "Indigo Tint",
    token: "--color-indigo-soft",
    hex: "#EEF2FF",
    role: "Icon badges, selected chips, subtle active row fills, and callout highlights.",
    onColor: "dark",
  },
  {
    name: "App Background",
    token: "--color-background",
    hex: "#F8FAFC",
    role: "Main canvas background providing crisp contrast under elevated white cards.",
    onColor: "dark",
  },
  {
    name: "Card Surface",
    token: "--color-surface",
    hex: "#FFFFFF",
    role: "Primary content cards, question containers, panels, and input surfaces.",
    onColor: "dark",
  },
  {
    name: "Slate Border",
    token: "--color-border",
    hex: "#E2E8F0",
    role: "Hairline 1px borders, table dividers, and clean SaaS card framing.",
    onColor: "dark",
  },
  {
    name: "Body Ink",
    token: "--color-ink-secondary",
    hex: "#475569",
    role: "Readable supporting copy, descriptions, and exam metadata.",
    onColor: "light",
  },
  {
    name: "Muted Caption",
    token: "--color-ink-muted",
    hex: "#64748B",
    role: "Secondary labels, timestamps, subject codes, and helper hints.",
    onColor: "light",
  },
] as const;

export const SEMANTIC_STATUS_TOKENS = [
  {
    label: "High Priority",
    variant: "priority-high" as const,
    note: "Appeared in >= 60% of indexed papers",
  },
  {
    label: "Medium Priority",
    variant: "priority-medium" as const,
    note: "Appeared in 30–59% of indexed papers",
  },
  {
    label: "Core Concept",
    variant: "priority-standard" as const,
    note: "Foundational syllabus coverage",
  },
  {
    label: "Published",
    variant: "success" as const,
    note: "Verified & visible to students",
  },
  {
    label: "Under Review",
    variant: "warning" as const,
    note: "Awaiting admin / faculty check",
  },
  {
    label: "AI Generated",
    variant: "indigo" as const,
    note: "Drafted by AI, pending verification",
  },
] as const;

export const ANSWER_WORKFLOW_STEPS = [
  "Draft",
  "AI Generated",
  "Under Review",
  "Verified",
  "Published",
] as const;
