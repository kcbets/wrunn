import type { Metadata } from "next";
import Link from "next/link";
import { LeadEvent } from "@/components/campaign/LeadEvent";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = {
  title: "You're booked",
  description:
    "You're booked! Check your email for the calendar invite. No prep needed. Just bring one upcoming event in mind.",
  robots: "noindex",
};

export default function BookedPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-chalk text-ink">
      <LeadEvent />
      <header className="px-5 pb-2 pt-6 sm:px-8">
        <Wordmark className="h-5 w-auto text-pine" />
      </header>
      <main className="flex flex-1 items-center px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[560px]">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-pine sm:text-[48px]">
            You&apos;re booked!
          </h1>
          <p className="mt-5 text-[18px] leading-[1.55] text-ink/80">
            Check your email for the calendar invite. No prep needed. Just bring one upcoming event in mind.
          </p>
        </div>
      </main>
      <footer className="px-5 pb-8 text-[12px] text-muted sm:px-8">
        <Link href="/privacy" className="underline-offset-2 hover:underline">
          Privacy
        </Link>
        <span className="px-2">·</span>
        <Link href="/terms" className="underline-offset-2 hover:underline">
          Terms
        </Link>
      </footer>
    </div>
  );
}
