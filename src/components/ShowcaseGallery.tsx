"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { EditorialPass } from "@/components/EditorialPass";

type PhotoTile = {
  kind: "photo";
  src: string;
  alt: string;
};

type PassTile = {
  kind: "pass";
  pass: Parameters<typeof EditorialPass>[0];
};

type Tile = PhotoTile | PassTile;

const ROW_ONE: Tile[] = [
  {
    kind: "photo",
    src: "/photos/festival-lights.jpg",
    alt: "Daps festival activation crowd under stage lights",
  },
  {
    kind: "pass",
    pass: {
      brand: "Daps",
      stampsLabel: "ACCESS",
      stampsValue: "ALL",
      stripSrc: "/photos/outdoor-event.jpg",
      stripAlt: "Festival crowd with confetti",
      pill: "Weekend pass live",
      leftField: { label: "GUEST", value: "On site" },
      rightField: { label: "GATE", value: "A" },
      qrValue: "DAPS-WKND-2041",
      code: "DAPS-WKND-2041",
    },
  },
  {
    kind: "photo",
    src: "/photos/coffee-pour.jpg",
    alt: "Friends lifting coffee drinks together",
  },
  {
    kind: "pass",
    pass: {
      brand: "Ninth Cup Coffee",
      stampsValue: "8 / 9",
      stripSrc: "/photos/latte.jpg",
      stripAlt: "Iced coffee on a cafe counter",
      pill: "1 away from a free coffee",
      punches: { filled: 8, total: 9, freeIndex: 9 },
      leftField: { label: "MEMBER", value: "Guest Pass" },
      rightField: { label: "NEXT REWARD", value: "9th Cup Free" },
      qrValue: "NINTH-CUP-0809",
      code: "NINTH-CUP-0809",
    },
  },
  {
    kind: "photo",
    src: "/photos/citrus.jpg",
    alt: "Citrus fruit arranged around a glass bottle",
  },
];

const ROW_TWO: Tile[] = [
  {
    kind: "pass",
    pass: {
      brand: "Solis Citrus",
      stampsLabel: "DROP",
      stampsValue: "01",
      stripSrc: "/photos/sparkling.jpg",
      stripAlt: "Unlabeled sparkling water bottle",
      pill: "Sample unlocked",
      leftField: { label: "OFFER", value: "Store unlock" },
      rightField: { label: "FIND", value: "Nearby" },
      qrValue: "SOLIS-DROP-0019",
      code: "SOLIS-DROP-0019",
    },
  },
  {
    kind: "photo",
    src: "/photos/concert-hands.jpg",
    alt: "Concert crowd filming the stage",
  },
  {
    kind: "pass",
    pass: {
      brand: "Mesa Sound ’27",
      stampsLabel: "TIER",
      stampsValue: "VIP",
      stripSrc: "/photos/festival-crowd.jpg",
      stripAlt: "Concert crowd facing the stage",
      pill: "Sponsor lounge open",
      leftField: { label: "SET", value: "21:40" },
      rightField: { label: "GATE", value: "North" },
      qrValue: "MESA-VIP-2701",
      code: "MESA-VIP-2701",
    },
  },
  {
    kind: "photo",
    src: "/photos/boutique.jpg",
    alt: "Boutique clothing shop interior",
  },
  {
    kind: "pass",
    pass: {
      brand: "Atelier North",
      stampsLabel: "POP-UP",
      stampsValue: "03",
      stripSrc: "/photos/coffee-shop.jpg",
      stripAlt: "Warm retail interior",
      pill: "Look held",
      leftField: { label: "VISIT", value: "In store" },
      rightField: { label: "CITY", value: "Open" },
      qrValue: "ATELIER-POP-0312",
      code: "ATELIER-POP-0312",
    },
  },
];

function TileCard({ tile }: { tile: Tile }) {
  if (tile.kind === "photo") {
    return (
      <div className="relative h-[420px] overflow-hidden bg-[#eceeea] sm:h-[475px]">
        <Image src={tile.src} alt={tile.alt} fill sizes="380px" className="object-cover" />
      </div>
    );
  }

  return (
    <div className="flex h-[420px] items-center justify-center overflow-hidden bg-[#e7eee9] px-3 sm:h-[475px]">
      <div className="w-[250px] origin-center scale-[0.78] sm:w-[270px] sm:scale-[0.82]">
        <EditorialPass {...tile.pass} />
      </div>
    </div>
  );
}

function Row({
  tiles,
  offset,
}: {
  tiles: Tile[];
  offset: number;
}) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div
        className="flex gap-3.5 transition-transform duration-500"
        style={{ transform: `translateX(${offset}px)` }}
      >
        {tiles.map((tile, index) => (
          <div key={index} className="w-[min(78vw,360px)] shrink-0 sm:w-[360px]">
            <TileCard tile={tile} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShowcaseGallery() {
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(true);
  const step = 374;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function move(dir: number) {
    setIndex((current) => {
      const next = current + dir;
      if (next < 0) return ROW_ONE.length - 1;
      if (next > ROW_ONE.length - 1) return 0;
      return next;
    });
  }

  return (
    <section id="work" className="relative pb-20" aria-label="Activation showcase">
      <p className="mb-4 pr-5 text-right font-mono text-[12px] uppercase tracking-[0.22em] text-muted sm:pr-10 lg:pr-16">
        See our work
      </p>
      <div className="relative">
        <button
          type="button"
          onClick={() => move(-1)}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white/90"
          aria-label="Previous photos"
        >
          ‹
        </button>
        <div className="grid gap-3.5">
          <Row tiles={ROW_ONE} offset={-index * step} />
          <Row
            tiles={ROW_TWO}
            offset={wide ? index * step - step / 2 : -index * step}
          />
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-white/90"
          aria-label="Next photos"
        >
          ›
        </button>
      </div>
    </section>
  );
}
