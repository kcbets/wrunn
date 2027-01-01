"use client";

import { useState, type ReactNode } from "react";
import { GuideModal } from "@/components/GuideModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function ReportsShell({ children }: { children: ReactNode }) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <>
      <SiteHeader onCustomPass={() => setGuideOpen(true)} />
      {children}
      <SiteFooter onCustomPass={() => setGuideOpen(true)} />
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
