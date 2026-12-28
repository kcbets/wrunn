"use client";

import { useState, type ReactNode } from "react";
import { GuideModal } from "@/components/GuideModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { trackEvent } from "@/lib/analytics";

export function ReportsShell({ children }: { children: ReactNode }) {
  const [guideOpen, setGuideOpen] = useState(false);

  function openGuide() {
    trackEvent("Wallet Pass 101 Guide Opened", { page: "/reports-101" });
    setGuideOpen(true);
  }

  return (
    <>
      <SiteHeader onCustomPass={openGuide} />
      {children}
      <SiteFooter onCustomPass={openGuide} />
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
