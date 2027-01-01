import type { Metadata } from "next";
import Link from "next/link";
import { BookingEmbed } from "@/components/campaign/BookingEmbed";
import { EventPassMock } from "@/components/campaign/EventPassMock";
import { Wordmark } from "@/components/Wordmark";
import { getBookingUrl } from "@/lib/campaign";

export const metadata: Metadata = {
  title: "Prove your events actually make money",
  description:
    "Hand out a simple phone pass at your booth. See who comes back and who buys. Walk into your next meeting with real numbers, not guesses.",
};

const STEPS = [
  {
    n: "1",
    title: "Tap at the booth.",
    body: "Guests save your branded pass to Apple Wallet in 2 seconds.",
  },
  {
    n: "2",
    title: "Track what happens next.",
    body: "See who signs up, comes back, and buys.",
  },
  {
    n: "3",
    title: "Bring the receipts.",
    body: "Export one clean report for your boss on Monday morning.",
  },
] as const;

export default function EventsPage() {
  const bookingUrl = getBookingUrl();

  return (
    <div className="bg-chalk text-ink">
      <header className="px-5 pb-2 pt-6 sm:px-8">
        <Wordmark className="h-5 w-auto text-pine" />
      </header>

      <main>
        <section className="px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <div className="mx-auto max-w-[640px]">
            <h1 className="text-[40px] font-semibold leading-[0.98] tracking-[-0.04em] text-pine sm:text-[56px]">
              Prove your events actually make money.
            </h1>
            <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.55] text-ink/80 sm:text-[19px]">
              Hand out a simple phone pass at your booth. See who comes back and who buys. Walk into your next meeting with real numbers, not guesses.
            </p>
            <a
              href="#book"
              className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-pine px-6 text-[16px] font-semibold text-chalk sm:w-auto"
            >
              Book a 15-Min Demo
            </a>
            <p className="mt-3 text-[14px] leading-5 text-muted">
              No apps to download. Works right in Apple Wallet.
            </p>
            {/* Optional client logo or one-line quote can go here. */}
          </div>
        </section>

        <section className="border-y border-hairline bg-white px-5 py-12 sm:px-8 sm:py-16">
          <ol className="mx-auto grid max-w-[980px] gap-8 sm:grid-cols-3 sm:gap-10">
            {STEPS.map((step) => (
              <li key={step.n}>
                <p className="text-[13px] font-semibold tracking-[0.08em] text-pine">{step.n}</p>
                <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-ink">{step.title}</h2>
                <p className="mt-2 text-[15px] leading-[1.55] text-ink/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[980px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <EventPassMock />
            <div className="rounded-[24px] border border-hairline bg-white p-6 sm:p-8">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-pine">Monday Morning Report</h2>
                <span className="rounded-full bg-chalk px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-pine">
                  Sample Report
                </span>
              </div>
              <dl className="mt-6 space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                  <dt className="text-[15px] text-ink/70">Passes saved</dt>
                  <dd className="text-[28px] font-semibold tracking-[-0.04em] text-pine">1,200</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                  <dt className="text-[15px] text-ink/70">Repeat visits</dt>
                  <dd className="text-[28px] font-semibold tracking-[-0.04em] text-pine">340</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[15px] text-ink/70">Tracked sales</dt>
                  <dd className="text-[28px] font-semibold tracking-[-0.04em] text-pine">$42k</dd>
                </div>
              </dl>
              <p className="mt-5 text-[13px] leading-5 text-muted">
                1,200 passes → 340 repeat visits → $42k tracked sales
              </p>
            </div>
          </div>
        </section>

        <section id="book" className="scroll-mt-6 px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="mx-auto max-w-[760px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-pine sm:text-[34px]">
              Book a 15-Min Demo
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-ink/75">
              Pick a time that works. The call is 15 minutes.
            </p>
            <div className="mt-6">
              {bookingUrl ? (
                <>
                  <BookingEmbed url={bookingUrl} />
                  <p className="mt-3 text-center text-[13px] leading-5 text-muted">
                    <a href={bookingUrl} className="underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
                      Open the booking page
                    </a>
                  </p>
                </>
              ) : (
                <div className="rounded-[24px] border border-hairline bg-white px-6 py-10 text-center">
                  <p className="text-[16px] leading-6 text-ink/80">
                    The 15-minute calendar will show here once booking is connected.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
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
