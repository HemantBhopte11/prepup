import * as React from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

interface SiteShellProps {
  children: React.ReactNode;
  showAnnouncement?: boolean;
}

export function SiteShell({
  children,
  showAnnouncement = true,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      {showAnnouncement && <AnnouncementBar />}
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
