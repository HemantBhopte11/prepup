import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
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
import {
  UNIVERSITIES,
  getBranchesByUniversity,
  getSubjectsByFilter,
  getUniversityBySlug,
} from "@/data/catalog";

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.slug }));
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);

  if (!university) {
    notFound();
  }

  const branches = getBranchesByUniversity(university.id);
  const subjects = getSubjectsByFilter({ universityId: university.id });

  return (
    <SiteShell>
      {/* University Hero */}
      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <Container className="space-y-6">
          <Link
            href="/universities"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#111B35]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Universities
          </Link>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={university.status === "Active" ? "success" : "indigo"}>
                  {university.status === "Active" ? "Active Catalog" : "Expanding"}
                </Badge>
                <Badge variant="outline">{university.schemeLabel}</Badge>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111B35] sm:text-4xl">
                {university.shortName} — {university.fullName}
              </h1>

              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B]">
                <MapPin className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                {university.location}
              </p>

              <p className="max-w-3xl text-base leading-relaxed text-[#475569]">
                {university.overview}
              </p>

              <ul className="space-y-2 pt-1">
                {university.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[#111B35]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="bg-[#F8FAFC] lg:col-span-4">
              <CardContent className="space-y-4 p-6">
                <h2 className="font-display text-base font-bold text-[#111B35]">
                  Catalog Snapshot
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                    <p className="text-xs text-[#64748B]">Branches</p>
                    <p className="font-display text-2xl font-bold text-[#111B35]">
                      {university.branchesCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                    <p className="text-xs text-[#64748B]">Indexed Papers</p>
                    <p className="font-display text-2xl font-bold text-[#111B35]">
                      {university.papersIndexed}+
                    </p>
                  </div>
                </div>
                <Button variant="primary" className="w-full" asChild>
                  <Link href={`/explore?university=${university.id}`}>
                    Launch Academic Selector
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Branches & Featured Subjects */}
      <section className="py-12 sm:py-16">
        <Container className="space-y-12">
          {/* Branches */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#111B35]">
              Available Branches
            </h2>
            {branches.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-sm text-[#475569]">
                  Branch indexing for {university.shortName} is currently in
                  progress. Explore our active{" "}
                  <Link
                    href="/universities/rgpv"
                    className="font-semibold text-[#4F46E5] hover:underline"
                  >
                    RGPV catalog
                  </Link>{" "}
                  to preview full subject dashboards and answers.
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {branches.map((branch) => (
                  <Card key={branch.id} interactive>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                          <Layers className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <Badge variant="navy" className="font-mono">
                          {branch.shortName}
                        </Badge>
                      </div>
                      <CardTitle className="pt-2 text-lg">{branch.name}</CardTitle>
                      <CardDescription>
                        Semesters indexed: {branch.semesters.join(", ")}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button variant="secondary" size="sm" className="w-full" asChild>
                        <Link
                          href={`/explore?university=${university.id}&branch=${branch.id}`}
                        >
                          Browse {branch.shortName} Subjects
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Indexed Subjects */}
          {subjects.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[#111B35]">
                  Featured Subjects ({subjects.length})
                </h2>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/papers">
                    <FileText className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                    Browse PYQ Papers
                  </Link>
                </Button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((sub) => (
                  <Card key={sub.id} interactive className="flex flex-col justify-between">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="navy" className="font-mono">
                          {sub.code}
                        </Badge>
                        <Badge variant="outline">Sem {sub.semester}</Badge>
                      </div>
                      <CardTitle className="pt-2 text-base">{sub.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {sub.overview}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                        <GraduationCap className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                        {sub.totalPapersIndexed} papers indexed
                      </span>
                      <Button variant="primary" size="sm" asChild>
                        <Link href={`/subjects/${sub.slug}`}>
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          Open
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </SiteShell>
  );
}
