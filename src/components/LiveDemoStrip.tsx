"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AddToWallet } from "@/components/AddToWallet";
import { WalletPass } from "@/components/WalletPass";
import {
  coffeePassWithPunches,
  cpgPass,
  festivalPass,
  type PassTheme,
} from "@/lib/passes";

const TABS = [
  { id: "coffee", label: "Coffee", href: "/coffee" },
  { id: "cpg", label: "CPG Sampling", href: "/cpg" },
  { id: "festival", label: "Festival Sponsor", href: "/festival" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function LiveDemoStrip({
  coffeePassUrl,
}: {
  coffeePassUrl: string | null;
}) {
  const [tab, setTab] = useState<TabId>("coffee");
  const [punches, setPunches] = useState(3);
  const [sampled, setSampled] = useState(false);
  const [perk, setPerk] = useState("Water refill open");

  const pass: PassTheme = useMemo(() => {
    if (tab === "coffee") return coffeePassWithPunches(punches);
    if (tab === "cpg") {
      return {
        ...cpgPass,
        primary: { label: "SAMPLE", value: sampled ? "Offer unlocked" : "Seltzer" },
        secondary: [
          { label: "COUPON", value: sampled ? "Ready" : "Locked" },
          { label: "STORE", value: sampled ? "Nearby" : "—" },
        ],
      };
    }
    return {
      ...festivalPass,
      secondary: [
        { label: "LIVE", value: perk },
        { label: "MERCH", value: "Drop" },
      ],
    };
  }, [tab, punches, sampled, perk]);

  const active = TABS.find((item) => item.id === tab) ?? TABS[0];

  return (
    <section className="border-y border-hairline bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Live preview
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Try a pass before the call.
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted">
            Toggle a vertical, tap the card, and watch the Wallet preview update.
            Then open the dedicated demo built to send straight to a prospect.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`h-10 rounded-full px-4 text-sm ${
                  tab === item.id
                    ? "bg-pine text-chalk"
                    : "border border-hairline bg-chalk text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {tab === "coffee" ? (
              <button
                type="button"
                onClick={() => setPunches((value) => (value >= 8 ? 0 : value + 1))}
                className="h-11 rounded-full border border-hairline px-4 text-sm"
              >
                Punch card
              </button>
            ) : null}
            {tab === "cpg" ? (
              <button
                type="button"
                onClick={() => setSampled(true)}
                className="h-11 rounded-full border border-hairline px-4 text-sm"
              >
                Unlock sample offer
              </button>
            ) : null}
            {tab === "festival" ? (
              <button
                type="button"
                onClick={() =>
                  setPerk((value) =>
                    value === "Water refill open" ? "Merch drop live" : "Water refill open",
                  )
                }
                className="h-11 rounded-full border border-hairline px-4 text-sm"
              >
                Push a live perk
              </button>
            ) : null}
            <Link
              href={active.href}
              className="inline-flex h-11 items-center rounded-full bg-pine px-4 text-sm font-medium text-chalk"
            >
              Open {active.label} demo
            </Link>
            {tab === "coffee" ? (
              <AddToWallet
                passUrl={coffeePassUrl}
                verticalLabel="Ninth Cup Coffee"
              />
            ) : null}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <WalletPass pass={pass} />
        </div>
      </div>
    </section>
  );
}
