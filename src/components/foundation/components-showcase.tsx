import {
  Bookmark,
  BookOpen,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  Flame,
  GraduationCap,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import type { MasterQuestionPreview, UniversitySummary } from "@/types/academic";

const SAMPLE_UNIVERSITY: UniversitySummary = {
  id: "rgpv",
  shortName: "RGPV",
  fullName: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
  location: "Bhopal, Madhya Pradesh",
  branchesCount: 8,
  papersIndexed: 140,
  status: "Active",
};

const SAMPLE_QUESTION: MasterQuestionPreview = {
  id: "q-cs303-avl",
  subjectCode: "CS-303",
  chapter: "Unit 3 · Trees & Balanced Search Trees",
  masterQuestion:
    "Explain AVL Tree rotations (LL, RR, LR, and RL) with step-by-step insertion examples and balance factor calculations.",
  marks: 7,
  appearedInPapers: 4,
  totalAvailablePapers: 5,
  yearsAsked: ["Dec 2024", "May 2023", "Dec 2022", "Nov 2020"],
  priority: "high",
  answerStatus: "Published",
};

export function ComponentsShowcase() {
  const historicalFrequencyPct = Math.round(
    (SAMPLE_QUESTION.appearedInPapers / SAMPLE_QUESTION.totalAvailablePapers) *
      100
  );

  return (
    <section
      id="components"
      className="scroll-mt-20 border-y border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Step 3 · Reusable Component Primitives"
          title="UI Kit Built for Academic Clarity"
          description="Buttons, search controls, university cards, and master-question cards engineered for consistency across Phase 2 public pages, Phase 3 student tools, and Phase 4 admin workflows."
        />

        {/* Row 1: Buttons & Search Input */}
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-6">
            <CardHeader>
              <CardTitle className="text-base">Button Variants &amp; Hierarchy</CardTitle>
              <CardDescription>
                Consistent focus rings, hover elevation, and clear primary-vs-secondary emphasis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary Indigo</Button>
                <Button variant="navy">Primary Navy</Button>
                <Button variant="secondary">Secondary Soft</Button>
                <Button variant="outline">Outline Card</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-[#F1F5F9] pt-4">
                <Button variant="primary" size="sm">
                  Small Action
                </Button>
                <Button variant="primary" size="md">
                  Default Size
                </Button>
                <Button variant="navy" size="lg">
                  Large Hero CTA
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-6">
            <CardHeader>
              <CardTitle className="text-base">Search &amp; Academic Filter Controls</CardTitle>
              <CardDescription>
                Foundation inputs supporting university, branch, semester, and natural-language question search.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Input
                  type="search"
                  aria-label="Preview question search input"
                  placeholder="Search questions, e.g. AVL tree rotation or Dijkstra..."
                  leadingIcon={<Search className="h-4 w-4" />}
                  readOnly
                />
                <Button variant="primary" className="shrink-0">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Filter
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 text-xs font-medium text-[#475569]">
                <span className="rounded-md bg-white px-2.5 py-1 text-[#111B35] shadow-2xs ring-1 ring-[#E2E8F0]">
                  RGPV
                </span>
                <span aria-hidden="true">→</span>
                <span className="rounded-md bg-white px-2.5 py-1 text-[#111B35] shadow-2xs ring-1 ring-[#E2E8F0]">
                  Computer Science (CSE)
                </span>
                <span aria-hidden="true">→</span>
                <span className="rounded-md bg-white px-2.5 py-1 text-[#111B35] shadow-2xs ring-1 ring-[#E2E8F0]">
                  Semester 3
                </span>
                <span aria-hidden="true">→</span>
                <span className="rounded-md bg-[#EEF2FF] px-2.5 py-1 font-semibold text-[#4338CA]">
                  Data Structures
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Row 2: Card Specimen (University + Master Question) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sample University Card */}
          <div id="universities" className="scroll-mt-24 lg:col-span-5">
            <Card interactive className="flex h-full flex-col justify-between">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="success">Initial Launch Target</Badge>
                </div>
                <div className="pt-3">
                  <div className="flex items-center gap-2">
                    <CardTitle>{SAMPLE_UNIVERSITY.shortName}</CardTitle>
                    <span className="font-mono text-xs text-[#64748B]">
                      · {SAMPLE_UNIVERSITY.location}
                    </span>
                  </div>
                  <CardDescription className="mt-1">
                    {SAMPLE_UNIVERSITY.fullName}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                    <p className="text-xs text-[#64748B]">Branches</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#111B35]">
                      {SAMPLE_UNIVERSITY.branchesCount}+
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                    <p className="text-xs text-[#64748B]">Sample Papers</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#111B35]">
                      {SAMPLE_UNIVERSITY.papersIndexed}+
                    </p>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <GraduationCap className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  University Card Specimen
                </span>
                <Button variant="outline" size="sm">
                  Phase 2 Browse
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Sample Master Question Card */}
          <div id="pyq-preview" className="scroll-mt-24 lg:col-span-7">
            <Card interactive className="flex h-full flex-col justify-between">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="navy" className="font-mono">
                      {SAMPLE_QUESTION.subjectCode}
                    </Badge>
                    <Badge variant="priority-high">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      High Priority
                    </Badge>
                    <Badge variant="success">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {SAMPLE_QUESTION.answerStatus}
                    </Badge>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#111B35]">
                    {SAMPLE_QUESTION.marks} Marks
                  </span>
                </div>

                <p className="pt-2 text-xs font-medium text-[#64748B]">
                  {SAMPLE_QUESTION.chapter}
                </p>
                <CardTitle className="text-base leading-snug sm:text-lg">
                  {SAMPLE_QUESTION.masterQuestion}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E0E7FF] bg-[#EEF2FF]/60 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#111B35] sm:text-sm">
                    <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    <span>
                      {SAMPLE_QUESTION.appearedInPapers}/
                      {SAMPLE_QUESTION.totalAvailablePapers} papers (
                      {historicalFrequencyPct}% historical frequency)
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#4338CA]">
                    Past paper frequency only
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-medium text-[#64748B]">
                    Years asked:
                  </span>
                  {SAMPLE_QUESTION.yearsAsked.map((year) => (
                    <Badge key={year} variant="outline" className="font-mono">
                      {year}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <BookOpen className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Master Question Card Specimen
                </span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    Bookmark
                  </Button>
                  <Button variant="primary" size="sm">
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF Answer
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
