"use client";

import { pagePath, trackEvent } from "@/lib/analytics";

export function TryLiveDemoLink() {
  return (
    <a
      href="#demo"
      className="text-[16px] font-medium"
      onClick={() =>
        trackEvent("CTA Clicked", { name: "try_live_demo", page: pagePath() })
      }
    >
      Try the live demo ↓
    </a>
  );
}
