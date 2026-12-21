"use client";

import Link from "next/link";
import { useState } from "react";
import { Wordmark } from "@/components/Wordmark";

const LINKS = [
  { href: "/reports-101", label: "Reports 101" },
  { href: "/coffee", label: "Coffee Demo" },
  { href: "/cpg", label: "CPG" },
  { href: "/festival", label: "Festival" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-chalk/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1312px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <Link href="/" className="text-pine" aria-label="wrunn home">
          <Wordmark className="h-[18px] w-auto sm:h-5" />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] text-ink/80 md:flex">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
          <Link
            href="/#custom"
            className="inline-flex h-11 items-center rounded-full bg-pine px-4 text-[14px] font-medium text-chalk"
          >
            Get a custom pass
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline md:hidden"
          aria-expanded={open}
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-4 bg-ink" />
            <span className="block h-px w-4 bg-ink" />
          </span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-hairline bg-chalk px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-[16px]">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/#custom"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-pine text-sm font-medium text-chalk"
            >
              Get a custom pass
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
