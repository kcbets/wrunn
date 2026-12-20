"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Wordmark } from "@/components/Wordmark";

const DEMO_LINKS = [
  { href: "/coffee", label: "Coffee" },
  { href: "/cpg", label: "CPG" },
  { href: "/festival", label: "Festival" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [demosOpen, setDemosOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-chalk/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link href="/" className="text-pine" aria-label="wrunn home">
          <Wordmark className="h-[18px] w-auto sm:h-5" />
        </Link>

        <nav className="hidden items-center gap-7 text-[14px] text-ink md:flex">
          <Link href="/#showcase" className="hover:text-pine">
            Showcase
          </Link>
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 hover:text-pine"
              aria-expanded={demosOpen}
              onClick={() => setDemosOpen((value) => !value)}
            >
              Demos
              <span aria-hidden="true">▾</span>
            </button>
            {demosOpen ? (
              <div className="absolute left-0 top-8 min-w-40 rounded-2xl border border-hairline bg-card p-2 shadow-[0_16px_40px_rgba(10,38,29,0.1)]">
                {DEMO_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl px-3 py-2 hover:bg-chalk"
                    onClick={() => setDemosOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <Link href="/#how-it-works" className="hover:text-pine">
            How it works
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex h-10 items-center rounded-full bg-pine px-3 text-[12px] font-medium text-chalk sm:px-4 sm:text-[13px]"
          >
            Book a demo
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline md:hidden"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-4 bg-ink" />
              <span className="block h-px w-4 bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-hairline bg-chalk px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-[16px]">
            <Link href="/#showcase" onClick={() => setOpen(false)}>
              Showcase
            </Link>
            {DEMO_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={pathname === link.href ? "text-pine" : ""}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#how-it-works" onClick={() => setOpen(false)}>
              How it works
            </Link>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-pine text-sm font-medium text-chalk"
            >
              Book a demo
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
