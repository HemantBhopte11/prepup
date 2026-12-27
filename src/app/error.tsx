"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SiteShell showAnnouncement={false}>
      <Container size="narrow" className="py-20">
        <Card className="border-rose-200 text-center shadow-card">
          <CardContent className="space-y-5 p-8 sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#111B35]">
              Something went wrong loading this view
            </h1>
            <p className="mx-auto max-w-md text-sm text-[#475569]">
              A temporary rendering error occurred. Try reloading this page or
              return to the PrepUp homepage.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button type="button" variant="primary" onClick={() => reset()}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Try Again
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Return Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </SiteShell>
  );
}
