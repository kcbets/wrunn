"use client";

import { useState } from "react";

const PERKS = ["Water refill", "Merch drop", "Sponsor lounge"] as const;

export function FestivalExperience() {
  const [live, setLive] = useState("Gates open");
  const [redeemed, setRedeemed] = useState<string[]>([]);

  return (
    <div className="rounded-[20px] border border-hairline bg-card p-8 sm:p-10">
      <h2 className="font-serif text-[36px] tracking-tight">Keep the weekend useful.</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">
        Push a live perk, redeem sponsor offers, and see what actually gets used.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setLive("Sunset set · 19:20")}
          className="h-12 rounded-full bg-pine px-5 text-sm font-medium text-chalk"
        >
          Push schedule drop
        </button>
        <button
          type="button"
          onClick={() => setLive("Merch window open")}
          className="h-12 rounded-full border border-hairline px-5 text-sm"
        >
          Open merch window
        </button>
      </div>
      <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
        Live · {live}
      </p>
      <ul className="mt-4 grid gap-3">
        {PERKS.map((perk) => (
          <li key={perk} className="flex items-center justify-between rounded-2xl bg-chalk px-4 py-3">
            <span>{perk}</span>
            <button
              type="button"
              onClick={() =>
                setRedeemed((current) =>
                  current.includes(perk) ? current : [...current, perk],
                )
              }
              className="h-9 rounded-full border border-hairline px-3 text-sm"
            >
              {redeemed.includes(perk) ? "Redeemed" : "Redeem"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
