"use client";

import { useEffect } from "react";

const SESSION_KEY = "wrunn_meta_lead";

export function LeadEvent() {
  useEffect(() => {
    let cancelled = false;
    let tries = 0;

    function fire() {
      if (cancelled) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
        const fbq = (window as Window & { fbq?: (...args: string[]) => void }).fbq;
        if (typeof fbq === "function") {
          sessionStorage.setItem(SESSION_KEY, "1");
          fbq("track", "Lead");
          return;
        }
      } catch {
        return;
      }

      tries += 1;
      if (tries < 20) window.setTimeout(fire, 150);
    }

    fire();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
