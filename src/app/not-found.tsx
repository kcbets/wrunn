import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-[1312px] flex-col items-start px-5 py-24 sm:px-10 lg:px-16">
        <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">404</p>
        <h1 className="font-serif mt-3 text-5xl tracking-tight">This page is not on the map.</h1>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-pine px-5 text-sm font-medium text-chalk"
        >
          Back to wrunn
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
