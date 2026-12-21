"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ROW_ONE = [
  { src: "/photos/home/card-1.jpg", alt: "Daps campus sampling table" },
  { src: "/photos/home/card-7-bubblr.jpg", alt: "Students holding sparkling water cans on campus" },
  { src: "/photos/home/card-2.jpg", alt: "Pocari Sweat ice slurry pouch by the water" },
  { src: "/photos/home/card-9-elf.jpg", alt: "Students holding sample packets at a campus table" },
  { src: "/photos/home/card-3.jpg", alt: "Guest holding a Pocari Sweat pouch" },
];

const ROW_TWO = [
  { src: "/photos/home/card-4.jpg", alt: "Game week sampling with a Pocari Sweat towel" },
  { src: "/photos/home/card-8-bubblr.jpg", alt: "Student holding a Bubblr can at a campus event" },
  { src: "/photos/home/card-5.jpg", alt: "Guest drinking Pocari Sweat in sunlight" },
  { src: "/photos/home/card-10-elf.jpg", alt: "Students holding sample packets on campus" },
  { src: "/photos/home/card-6.jpg", alt: "Sunset over the ocean with surfers" },
];

export function HomeCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(394);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    function sync() {
      const node = scrollerRef.current;
      if (!node) return;
      const card = node.querySelector<HTMLElement>("[data-card]");
      const row = node.querySelector<HTMLElement>("[data-row]");
      const gap = row ? Number.parseFloat(getComputedStyle(row).columnGap || getComputedStyle(row).gap) || 0 : 0;
      if (card) setStep(card.getBoundingClientRect().width + gap);
      const maxScroll = node.scrollWidth - node.clientWidth;
      setCanPrev(node.scrollLeft > 2);
      setCanNext(node.scrollLeft < maxScroll - 2);
    }

    sync();
    scroller.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      scroller.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  function move(dir: number) {
    scrollerRef.current?.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section id="work" className="relative bg-white pb-16 sm:pb-[94px]" aria-label="Work photos">
      <div className="relative">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={!canPrev}
          className="absolute left-2 top-1/2 z-10 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-black bg-white/90 text-black disabled:opacity-35 sm:left-[18px] sm:h-[46px] sm:w-[46px]"
          aria-label="Previous photos"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div ref={scrollerRef} className="home-carousel-scroll">
          <PhotoRow photos={ROW_ONE} />
          <div className="mt-2.5">
            <PhotoRow photos={ROW_TWO} offset={step / 2} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={!canNext}
          className="absolute right-2 top-1/2 z-10 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-black bg-white/90 text-black disabled:opacity-35 sm:right-[18px] sm:h-[46px] sm:w-[46px]"
          aria-label="Next photos"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function PhotoRow({
  photos,
  offset = 0,
}: {
  photos: { src: string; alt: string }[];
  offset?: number;
}) {
  return (
    <div
      data-row
      className="flex w-max gap-2.5 py-0.5 sm:gap-3.5"
      style={offset ? { paddingLeft: offset } : undefined}
    >
      {photos.map((photo, index) => (
        <div
          key={photo.src}
          data-card
          className="relative aspect-[4/5] w-[calc((100vw-10px)/1.05)] shrink-0 overflow-hidden bg-[#f3f3f3] sm:w-[calc((100vw-42px)/3.05)]"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            unoptimized
            priority={index < 3}
            className="object-cover"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
