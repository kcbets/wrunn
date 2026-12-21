"use client";

import Link from "next/link";
import { useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { HomeCarousel } from "@/components/HomeCarousel";
import { HomeFooter } from "@/components/HomeFooter";
import { HomeHeader } from "@/components/HomeHeader";

export function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="bg-white text-[#0a0a0a]">
      <HomeHeader onBook={() => setBookingOpen(true)} />
      <main>
        <section className="px-5 pb-12 pt-11 sm:px-10 sm:pb-16 sm:pt-[72px] lg:px-16">
          <h1 className="font-serif mx-auto mt-0 max-w-none text-center text-[44px] leading-[1.08] tracking-[-0.01em] sm:mt-[30px] sm:text-[60px] lg:text-[68px]">
            Real-world activations, built to measure
          </h1>
          <p className="mx-auto mt-6 max-w-[900px] text-center text-[17px] leading-[1.5] sm:mt-[34px] sm:text-[21px]">
            Product sampling, live events, and Apple Wallet passes that track every interaction.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:mt-10 sm:gap-[34px]">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex h-12 items-center rounded-full bg-pine px-[22px] text-[15px] font-medium text-white"
            >
              Book a meeting
            </button>
            <Link href="/coffee" className="inline-flex items-center gap-2.5 text-[16px] font-medium">
              Try the coffee demo <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <HomeCarousel />
      </main>
      <HomeFooter onBook={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
