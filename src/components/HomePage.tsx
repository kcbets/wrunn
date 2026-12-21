"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { HomeCarousel } from "@/components/HomeCarousel";
import { HomeFooter } from "@/components/HomeFooter";
import { HomeHeader } from "@/components/HomeHeader";
import { Wordmark } from "@/components/Wordmark";

export function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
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
      </main>
      <HomeFooter onBook={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
