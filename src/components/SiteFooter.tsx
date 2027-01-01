"use client";

import Link from "next/link";
import { PartnershipLink } from "@/components/PartnershipLink";
import { Wordmark } from "@/components/Wordmark";
import { pagePath, trackEvent } from "@/lib/analytics";

export function SiteFooter({ onCustomPass }: { onCustomPass?: () => void }) {
  return (
    <footer className="border-t border-hairline bg-chalk">
      <div className="mx-auto grid max-w-[1312px] gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-16">
        <div className="max-w-sm">
          <Link href="/" className="inline-block text-pine" aria-label="wrunn home">
            <Wordmark className="h-5 w-auto" />
          </Link>
          <p className="mt-5 text-[16px] font-medium tracking-[-0.01em] text-pine">
            Meaningful reporting for brand activations.
          </p>
          <PartnershipLink />
          <p className="font-serif mt-5 text-[24px] leading-[1.3] tracking-tight text-ink">
            Real-world activations, built to measure
          </p>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
            Get involved
          </p>
          <div className="mt-5 flex flex-col gap-4 text-[16px]">
            <Link
              href="/reports-101"
              onClick={() => trackEvent("CTA Clicked", { name: "reports_101", page: pagePath() })}
            >
              Reports 101
            </Link>
            <Link
              href="/coffee"
              onClick={() => trackEvent("CTA Clicked", { name: "coffee_demo", page: pagePath() })}
            >
              Coffee Demo
            </Link>
            <Link
              href="/cpg"
              onClick={() => trackEvent("CTA Clicked", { name: "cpg_demo", page: pagePath() })}
            >
              CPG
            </Link>
            <Link
              href="/festival"
              onClick={() => trackEvent("CTA Clicked", { name: "festival_demo", page: pagePath() })}
            >
              Festival
            </Link>
            {onCustomPass ? (
              <button
                type="button"
                onClick={() => {
                  trackEvent("CTA Clicked", { name: "get_custom_pass", page: pagePath() });
                  onCustomPass();
                }}
                className="text-left"
              >
                Get a custom pass
              </button>
            ) : (
              <Link
                href="/#custom"
                onClick={() =>
                  trackEvent("CTA Clicked", { name: "get_custom_pass", page: pagePath() })
                }
              >
                Get a custom pass
              </Link>
            )}
          </div>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
            Site
          </p>
          <div className="mt-5 flex flex-col gap-4 text-[16px]">
            <Link href="/#work">See our work</Link>
            <Link href="/#custom">Build a pass</Link>
            <a href="https://wrunn.com">wrunn.com</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1312px] flex-col gap-3 border-t border-hairline px-5 py-7 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p>© 2026 wrunn. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
