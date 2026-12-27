import Link from "next/link";
import { ArrowLeft, Compass, Search } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export default function NotFoundPage() {
  return (
    <SiteShell showAnnouncement={false}>
      <Container size="narrow" className="py-20">
        <Card className="border-[#E2E8F0] text-center shadow-card">
          <CardContent className="space-y-5 p-8 sm:p-12">
            <Badge variant="indigo" className="mx-auto">
              404 · Page Not Found
            </Badge>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#111B35]">
              We couldn&apos;t find that academic page
            </h1>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-[#475569]">
              The subject, chapter, or question link may have moved. Jump back
              to the Academic Explorer or search across all indexed topics.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button variant="primary" asChild>
                <Link href="/explore">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Academic Explorer
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/search">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search PrepUp
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </SiteShell>
  );
}
