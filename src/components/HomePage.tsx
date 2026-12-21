"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { GuideModal } from "@/components/GuideModal";
import { PartnershipModal } from "@/components/PartnershipModal";
import { HomeCarousel } from "@/components/HomeCarousel";
import { HomeFooter } from "@/components/HomeFooter";
import { HomeHeader } from "@/components/HomeHeader";
import { Wordmark } from "@/components/Wordmark";

export function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [partnershipOpen, setPartnershipOpen] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRoot = root.style.background;
    const previousBody = body.style.background;
    root.style.background = "#fff";
    body.style.background = "#fff";

    let done = false;
    let cancelled = false;
    const start = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setPlay(true);
        });
      });
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!done && !cancelled) {
          done = true;
          start();
        }
      });
      const fallback = window.setTimeout(() => {
        if (!done && !cancelled) {
          done = true;
          start();
        }
      }, 600);
      return () => {
        cancelled = true;
        window.clearTimeout(fallback);
        root.style.background = previousRoot;
        body.style.background = previousBody;
      };
    }

    start();
    return () => {
      cancelled = true;
      root.style.background = previousRoot;
      body.style.background = previousBody;
    };
  }, []);

  return (
    <div className={`home-anim min-h-screen bg-white text-pine ${play ? "play" : ""}`}>
      <HomeHeader />
      <main>
        <section className="flex flex-col items-center px-5 pb-14 pt-[52px] text-center sm:px-10 sm:pb-[76px] sm:pt-[70px] lg:px-16">
          <div className="relative w-[min(300px,74vw)] sm:w-[min(520px,62vw)]">
            <h1 className="home-wm-clip">
              <Wordmark className="block h-auto w-full text-pine" />
            </h1>
            <div className="home-dash" aria-hidden="true" />
          </div>
          <p className="home-tagline mt-[18px] text-[clamp(19px,1.75vw,25px)] font-medium tracking-[-0.012em] text-pine sm:mt-[26px]">
            Meaningful reporting for brand activations.
          </p>
          <div className="home-cta mt-[30px] flex flex-wrap items-center justify-center gap-5 sm:mt-[38px] sm:gap-[30px]">
            <a
              href="#proof"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-pine px-5 text-center text-[15px] font-semibold leading-tight text-white sm:min-h-[50px] sm:px-[26px] sm:text-[15.5px]"
            >
              View our guide to reports 101
            </a>
            <Link
              href="/coffee"
              className="inline-flex items-center gap-[9px] text-[15px] font-medium text-pine sm:text-[15.5px]"
            >
              Try the coffee demo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <div className="home-work">
          <HomeCarousel />
        </div>
        <section id="proof" className="home-proof mx-auto max-w-[920px] scroll-mt-8 px-5 pb-20 pt-8 sm:px-10 sm:pb-24 sm:pt-12 lg:px-16">
          <p className="max-w-[18ch] text-[clamp(32px,4.4vw,52px)] font-medium leading-[1.12] tracking-[-0.035em] text-pine sm:max-w-[16ch]">
            <strong className="font-bold">We&apos;ve already demonstrated</strong> that consumers are willing to add branded cards to their digital wallets, keep them, and engage with the brand.
          </p>
          <ul className="mt-12 border-t border-hairline sm:mt-16">
            {[
              ["40%", "online store click through rate"],
              ["98%", "wallet pass retention after seven days"],
              ["69%", "wallet pass adoption"],
              ["2×", "previous event signup record (177 email sign ups)"],
              ["20%", "of samples converted to email signups"],
            ].map(([figure, label]) => (
              <li
                key={figure}
                className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-b border-hairline py-5 sm:grid-cols-[120px_1fr] sm:gap-8 sm:py-6"
              >
                <span className="text-[36px] font-bold leading-none tracking-[-0.04em] text-pine sm:text-[48px]">
                  {figure}
                </span>
                <span className="text-[16px] font-medium leading-snug tracking-[-0.012em] text-pine sm:text-[20px]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-[640px] sm:mt-16">
            <p className="text-[18px] font-medium leading-[1.65] tracking-[-0.012em] text-pine sm:text-[20px]">
              We&apos;re exploring partnerships that would allow us to recruit qualified consumers, expose them to different marketing experiences, and measure their actual purchasing behavior over 90 days, including in physical retail environments.
            </p>
            <button
              type="button"
              onClick={() => setPartnershipOpen(true)}
              className="mt-4 text-left text-[18px] font-medium tracking-[-0.012em] text-pine underline decoration-pine/50 underline-offset-[5px] transition-colors hover:decoration-pine sm:text-[20px]"
            >
              Think you can fit?
            </button>
            <p className="mt-6 text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-pine sm:text-[26px]">
              Wrunn measures what happens after the sample.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5 sm:mt-12 sm:gap-[30px]">
            <Link
              href="/coffee"
              className="inline-flex items-center gap-[9px] text-[15px] font-medium text-pine sm:text-[15.5px]"
            >
              Try the coffee demo <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-pine px-5 text-[15px] font-semibold text-white sm:min-h-[50px] sm:px-[26px] sm:text-[15.5px]"
            >
              Learn more
            </button>
          </div>
        </section>
      </main>
      <HomeFooter onBook={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
      <PartnershipModal open={partnershipOpen} onClose={() => setPartnershipOpen(false)} />
    </div>
  );
}
