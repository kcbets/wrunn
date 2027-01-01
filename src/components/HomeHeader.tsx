"use client";

import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { trackEvent } from "@/lib/analytics";

export function HomeHeader() {
  return (
    <header className="home-nav bg-white pt-[env(safe-area-inset-top)]">
      <div className="flex h-[68px] items-center justify-between px-5 sm:h-[84px] sm:px-10 lg:px-16">
        <Link href="/" className="text-pine" aria-label="wrunn home">
          <Wordmark className="h-7 w-auto sm:h-9" />
        </Link>
        <a
          href="#proof"
          className="inline-flex h-[38px] items-center rounded-full bg-pine px-[15px] text-[13.5px] font-semibold text-white sm:h-11 sm:px-5 sm:text-[15px]"
          onClick={() => trackEvent("CTA Clicked", { name: "for_brands", page: "/" })}
        >
          For brands
        </a>
      </div>
    </header>
  );
}
