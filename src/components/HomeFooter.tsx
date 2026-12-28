"use client";

import Link from "next/link";
import { PartnershipLink } from "@/components/PartnershipLink";
import { Wordmark } from "@/components/Wordmark";
import { trackEvent } from "@/lib/analytics";

export function HomeFooter({ onBook }: { onBook: () => void }) {
  return (
    <footer className="home-footer border-t border-[#e6e9e7] bg-white px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-12">
        <div className="max-w-[340px]">
          <Link href="/" className="inline-block text-pine" aria-label="wrunn home">
            <Wordmark className="h-7 w-auto" />
          </Link>
          <p className="mt-4 text-[16px] font-medium tracking-[-0.01em] text-pine">
            Meaningful reporting for brand activations.
          </p>
          <PartnershipLink />
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#8a8f94]">
            Get involved
          </p>
          <div className="mt-5 flex flex-col items-start gap-4 text-[16px] text-[#0a0a0a]">
            <Link
              href="/reports-101"
              onClick={() => trackEvent("CTA Clicked", { name: "reports_101", page: "/" })}
            >
              Reports 101
            </Link>
            <Link
              href="/coffee"
              onClick={() => trackEvent("CTA Clicked", { name: "try_coffee_demo", page: "/" })}
            >
              Try the coffee demo
            </Link>
            <button type="button" onClick={onBook} className="text-left">
              For brands
            </button>
          </div>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#8a8f94]">
            Legal
          </p>
          <div className="mt-5 flex flex-col items-start gap-4 text-[16px] text-[#0a0a0a]">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-[#e8e8e8] pt-7 text-[13px] text-[#5f6368] sm:mt-16">
        © 2026 wrunn. All rights reserved.
      </div>
    </footer>
  );
}
