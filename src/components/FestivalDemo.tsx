"use client";

import { useState, type ReactNode } from "react";
import { AddToWallet } from "@/components/AddToWallet";
import { WalletPass } from "@/components/WalletPass";
import { festivalPass, type PassTheme } from "@/lib/passes";

const PERKS = [
  { id: "water", label: "Water refill" },
  { id: "merch", label: "Merch drop" },
  { id: "lounge", label: "Sponsor lounge" },
] as const;

export function FestivalDemo({
  passUrl,
  qr,
}: {
  passUrl: string | null;
  qr: ReactNode;
}) {
  const [liveDrop, setLiveDrop] = useState("Gates open");
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const pass: PassTheme = {
    ...festivalPass,
    secondary: [
      { label: "LIVE", value: liveDrop },
      { label: "REDEEMED", value: String(redeemed.length) },
    ],
  };

  function redeem(id: string) {
    setRedeemed((current) => (current.includes(id) ? current : [...current, id]));
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="flex flex-col items-center gap-6">
        <WalletPass pass={pass} />
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setLiveDrop("Sunset set · 19:20")}
            className="h-12 rounded-full bg-pine px-5 text-sm font-medium text-chalk"
          >
            Push schedule drop
          </button>
          <button
            type="button"
            onClick={() => setLiveDrop("Merch window open")}
            className="h-12 rounded-full border border-hairline px-5 text-sm"
          >
            Open merch window
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Sponsor redemptions
          </p>
          <ul className="mt-4 grid gap-3">
            {PERKS.map((perk) => {
              const done = redeemed.includes(perk.id);
              return (
                <li
                  key={perk.id}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-chalk px-4 py-3"
                >
                  <span>{perk.label}</span>
                  <button
                    type="button"
                    onClick={() => redeem(perk.id)}
                    className="h-9 rounded-full border border-hairline px-3 text-sm"
                  >
                    {done ? "Redeemed" : "Redeem"}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 font-mono text-[12px] text-muted">
            Session redemptions: {redeemed.length} / {PERKS.length}
          </p>
        </div>

        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="text-[15px] leading-7 text-muted">
            Producers and sponsors can keep perks current during the weekend and
            see which offers actually get used.
          </p>
          <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <AddToWallet passUrl={passUrl} verticalLabel="Festival sponsor" />
            <div className="hidden sm:block">{qr}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
