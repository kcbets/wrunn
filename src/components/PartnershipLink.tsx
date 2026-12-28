"use client";

import { useState } from "react";
import { PartnershipModal } from "@/components/PartnershipModal";
import { pagePath, trackEvent } from "@/lib/analytics";

export function PartnershipLink() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          trackEvent("Partnership Form Opened", { page: pagePath() });
          setOpen(true);
        }}
        className="mt-3 block text-left text-[15px] font-medium tracking-[-0.01em] text-pine underline decoration-pine/50 underline-offset-[4px] hover:decoration-pine"
      >
        Think you can fit?
      </button>
      <PartnershipModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
