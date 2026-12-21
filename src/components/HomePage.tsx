"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { GuideModal } from "@/components/GuideModal";
import { HomeCarousel } from "@/components/HomeCarousel";
import { HomeFooter } from "@/components/HomeFooter";
import { HomeHeader } from "@/components/HomeHeader";
import { Wordmark } from "@/components/Wordmark";

export function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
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
      <HomeHeader onBook={() => setBookingOpen(true)} />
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
            <Link
              href="/reports-101"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-pine px-5 text-center text-[15px] font-semibold leading-tight text-white sm:min-h-[50px] sm:px-[26px] sm:text-[15.5px]"
            >
              View our guide to reports 101
            </Link>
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
        <section className="home-proof mx-auto max-w-[760px] px-5 pb-16 pt-4 sm:px-10 sm:pb-20 sm:pt-6 lg:px-16">
          <p className="text-[clamp(19px,1.75vw,25px)] font-medium leading-[1.45] tracking-[-0.012em] text-pine">
            We&apos;ve already demonstrated that consumers are willing to add branded cards to their digital wallets, keep them, and engage with the brand.
          </p>
          <ul className="mt-8 list-disc space-y-3 pl-5 text-[clamp(19px,1.75vw,25px)] font-medium leading-[1.45] tracking-[-0.012em] text-pine sm:mt-10">
            <li>40% online store click through rate</li>
            <li>98% wallet pass retention after seven days</li>
            <li>69% wallet pass adoption</li>
            <li>2× previous event signup record (177 email sign ups)</li>
            <li>20% of samples converted to email signups</li>
          </ul>
          <p className="mt-8 text-[clamp(19px,1.75vw,25px)] font-medium leading-[1.45] tracking-[-0.012em] text-pine sm:mt-10">
            We&apos;re exploring partnerships that would allow us to recruit qualified consumers, expose them to different marketing experiences, and measure their actual purchasing behavior over 90 days, including in physical retail environments. Wrunn measures what happens after the sample.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10 sm:gap-[30px]">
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
    </div>
  );
}
