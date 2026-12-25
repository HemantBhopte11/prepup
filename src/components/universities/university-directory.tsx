"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Search } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { UNIVERSITIES } from "@/data/catalog";
import { cn } from "@/lib/utils";

type StatusFilter = "All" | "Active" | "Expanding";

export function UniversityDirectory() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNIVERSITIES.filter((u) => {
      if (statusFilter !== "All" && u.status !== statusFilter) return false;
      if (!q) return true;
      return (
        u.shortName.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.location.toLowerCase().includes(q) ||
        u.state.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter]);

  return (
    <div className="space-y-8">
      {/* Search & Status Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-md">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search universities"
            placeholder="Search by university name, acronym (RGPV), or city..."
            leadingIcon={<Search className="h-4 w-4" />}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Active", "Expanding"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                statusFilter === status
                  ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#111B35]"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-display text-base font-bold text-[#111B35]">
              No universities matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Try searching for RGPV, DAVV, AKTU, or VTU.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((uni) => (
            <Card key={uni.id} interactive className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant={uni.status === "Active" ? "success" : "indigo"}>
                    {uni.status === "Active" ? "Flagship Active" : "Expanding"}
                  </Badge>
                </div>

                <div className="pt-3">
                  <CardTitle className="text-xl">{uni.shortName}</CardTitle>
                  <p className="mt-0.5 text-sm font-semibold text-[#475569]">
                    {uni.fullName}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                    {uni.location} · {uni.schemeLabel}
                  </p>
                </div>
                <CardDescription className="pt-2">{uni.overview}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                    <p className="text-[11px] text-[#64748B]">Branches</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#111B35]">
                      {uni.branchesCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                    <p className="text-[11px] text-[#64748B]">Subjects</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#111B35]">
                      {uni.subjectsCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
                    <p className="text-[11px] text-[#64748B]">Papers</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[#111B35]">
                      {uni.papersIndexed}+
                    </p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex-wrap gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/universities/${uni.slug}`}>University Details</Link>
                </Button>
                <Button variant="primary" size="sm" asChild>
                  <Link href={`/explore?university=${uni.id}`}>
                    Select Branch &amp; Subject
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
