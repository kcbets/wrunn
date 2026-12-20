import Link from "next/link";
import { CustomPassForm } from "@/components/CustomPassForm";
import { ShowcaseGallery } from "@/components/ShowcaseGallery";

export default function HomePage() {
  return (
    <main>
      <section className="px-5 pb-16 pt-16 sm:px-10 lg:px-16 lg:pb-16 lg:pt-[72px]">
        <h1 className="font-serif mx-auto max-w-5xl text-center text-[44px] leading-[1.08] tracking-[-0.01em] sm:text-[60px] lg:text-[68px]">
          Real-world activations, built to measure
        </h1>
        <p className="mx-auto mt-8 max-w-[900px] text-center text-[18px] leading-[1.5] sm:text-[21px]">
          Product sampling, live events, and Apple Wallet passes that track every interaction.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
          <Link
            href="/#custom"
            className="inline-flex h-12 items-center rounded-lg bg-pine px-5 text-[15px] font-medium text-chalk"
          >
            Get a custom pass
          </Link>
          <Link href="/coffee" className="inline-flex items-center gap-2 text-[16px] font-medium">
            Try the live demo <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <ShowcaseGallery />

      <section className="border-t border-hairline px-5 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1312px] text-center">
          <h2 className="font-serif text-[40px] leading-[1.04] tracking-tight sm:text-[52px]">
            Try a live pass before the call.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[18px] leading-7 text-muted">
            Open a vertical demo, punch a coffee card, unlock a sample offer, or redeem a festival perk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/coffee" className="inline-flex h-12 items-center rounded-full bg-pine px-5 text-sm font-medium text-chalk">
              Coffee Demo
            </Link>
            <Link href="/cpg" className="inline-flex h-12 items-center rounded-full border border-hairline px-5 text-sm font-medium">
              CPG
            </Link>
            <Link href="/festival" className="inline-flex h-12 items-center rounded-full border border-hairline px-5 text-sm font-medium">
              Festival
            </Link>
          </div>
        </div>
      </section>

      <CustomPassForm />
    </main>
  );
}
