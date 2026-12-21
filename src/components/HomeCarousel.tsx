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
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(394);

  useEffect(() => {
    function layout() {
      const width = viewportRef.current?.clientWidth ?? window.innerWidth;
      const gap = 14;
      const visible = width <= 700 ? 1.05 : 3.05;
      const card = (width - gap * Math.floor(visible)) / visible;
      setStep(card + gap);
    }
    layout();
    window.addEventListener("resize", layout);
    return () => window.removeEventListener("resize", layout);
  }, []);

  function move(dir: number) {
    setIndex((current) => {
      const next = current + dir;
      if (next < 0) return ROW_ONE.length - 1;
      if (next >= ROW_ONE.length) return 0;
      return next;
    });
  }

  return (
    <section id="work" className="relative bg-white pb-16 sm:pb-[94px]" aria-label="Work photos">
      <div className="relative" ref={viewportRef}>
        <button
          type="button"
          onClick={() => move(-1)}
          className="absolute left-2 top-1/2 z-10 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-black bg-white/90 text-black sm:left-[18px] sm:h-[46px] sm:w-[46px]"
          aria-label="Previous photos"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <PhotoRow photos={ROW_ONE} offset={-index * step} />
        <div className="mt-2.5">
          <PhotoRow photos={ROW_TWO} offset={index * step - step / 2} />
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          className="absolute right-2 top-1/2 z-10 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-black bg-white/90 text-black sm:right-[18px] sm:h-[46px] sm:w-[46px]"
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
  offset,
}: {
  photos: { src: string; alt: string }[];
  offset: number;
}) {
  return (
    <div className="overflow-hidden py-0.5">
      <div
        className="flex gap-2.5 transition-transform duration-500 sm:gap-3.5"
        style={{ transform: `translateX(${offset}px)` }}
      >
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-[4/5] w-[calc((100vw-10px)/1.05)] shrink-0 overflow-hidden bg-[#f3f3f3] sm:w-[calc((100vw-42px)/3.05)]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 700px) 90vw, 33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
