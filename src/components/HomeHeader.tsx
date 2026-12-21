"use client";

import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export function HomeHeader({ onBook }: { onBook: () => void }) {
  return (
    <header className="home-nav bg-white pt-[env(safe-area-inset-top)]">
      <div className="flex h-[68px] items-center justify-between px-5 sm:h-[84px] sm:px-10 lg:px-16">
        <Link href="/" className="text-pine" aria-label="wrunn home">
          <Wordmark className="h-7 w-auto sm:h-9" />
        </Link>
        <button
          type="button"
          onClick={onBook}
          className="inline-flex h-[38px] items-center rounded-full bg-pine px-[15px] text-[13.5px] font-semibold text-white sm:h-11 sm:px-5 sm:text-[15px]"
        >
          For brands
        </button>
      </div>
    </header>
  );
}
