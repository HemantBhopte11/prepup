import {
  BarChart3,
  BookOpen,
  Compass,
  Download,
  FileCheck2,
  GitMerge,
  Layers,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Choose Your Curriculum",
    description:
      "Navigate cleanly from University → Branch → Semester → Subject without digging through cluttered folders.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Spot High-Frequency Questions",
    description:
      "See how often each question appeared across indexed previous-year papers so you prioritize high-impact topics first.",
    icon: BarChart3,
  },
  {
    step: "03",
    title: "Review Master Variations",
    description:
      "Understand how examiners reword the exact same concept across different sessions and years.",
    icon: GitMerge,
  },
  {
    step: "04",
    title: "Study Exam-Ready Answers",
    description:
      "Revise structured answers complete with derivations, algorithms, inline diagrams, and printable PDF export.",
    icon: FileCheck2,
  },
] as const;

const KEY_FEATURES = [
  {
    title: "Semantic Question Grouping",
    description:
      "Multiple past-paper phrasings of the same concept are consolidated under one clear Master Question while keeping original year wording visible.",
    icon: Layers,
  },
  {
    title: "Transparent Paper Frequency",
    description:
      "Counts show exact appearances across indexed papers (such as 4/5 papers · 80% historical frequency) without misleading prediction claims.",
    icon: BarChart3,
  },
  {
    title: "Structured Exam Answers",
    description:
      "Answers follow university marking schemes with clean definitions, complexity breakdowns, worked traces, and key takeaways.",
    icon: BookOpen,
  },
  {
    title: "Diagrams & Visual Flows",
    description:
      "Crisp SVG diagrams for AVL rotations, graph relaxations, linked-list pointers, K-Maps, and normalization hierarchies.",
    icon: Sparkles,
  },
  {
    title: "One-Click PDF Answers",
    description:
      "Export clean, ink-friendly answer sheets or full question papers straight to PDF for offline last-minute revision.",
    icon: Download,
  },
  {
    title: "Chapter & Topic Indexing",
    description:
      "Every question maps directly to its syllabus unit and topic so you can prepare chapter-by-chapter or by priority.",
    icon: Compass,
  },
] as const;

export function WorkflowAndFeatures() {
  return (
    <>
      {/* How PrepUp Works */}
      <section className="py-16 sm:py-20">
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="How PrepUp Works"
            title="Four Steps from Syllabus Confusion to Exam Confidence"
            description="Built around the exact way engineering students prepare for end-semester university exams."
            align="center"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} interactive>
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-bold text-[#94A3B8]">
                        {item.step}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#111B35]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Key Features */}
      <section className="border-y border-[#E2E8F0] bg-white py-16 sm:py-20">
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="Key Features"
            title="Everything You Need to Revise Efficiently"
            description="Designed specifically for university semester exams — structured by marks, units, paper history, and clarity."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} interactive>
                  <CardContent className="space-y-3.5 p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111B35] text-white">
                      <Icon className="h-5 w-5 text-[#A5B4FC]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#111B35]">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
