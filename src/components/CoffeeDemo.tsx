"use client";

import { useState, type ReactNode } from "react";
import { AddToWallet } from "@/components/AddToWallet";
import { WalletPass } from "@/components/WalletPass";
import { coffeePassWithPunches } from "@/lib/passes";

type EventItem = {
  id: number;
  label: string;
  time: string;
};

function stamp() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function CoffeeDemo({
  passUrl,
  qr,
}: {
  passUrl: string | null;
  qr: ReactNode;
}) {
  const [punches, setPunches] = useState(0);
  const [events, setEvents] = useState<EventItem[]>([
    { id: 1, label: "Pass ready on this device", time: "Now" },
  ]);

  function pushEvent(label: string) {
    setEvents((current) => [{ id: Date.now(), label, time: stamp() }, ...current].slice(0, 6));
  }

  function punch() {
    setPunches((current) => {
      if (current >= 8) return current;
      const next = current + 1;
      pushEvent(next === 8 ? "Reward unlocked · 9th cup" : `Punch ${next} of 8`);
      return next;
    });
  }

  function reset() {
    setPunches(0);
    pushEvent("Card reset for a new guest");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="flex flex-col items-center gap-6">
        <WalletPass pass={coffeePassWithPunches(punches)} />
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={punch}
            disabled={punches >= 8}
            className="h-12 rounded-full bg-pine px-5 text-sm font-medium text-chalk disabled:opacity-50"
          >
            {punches >= 8 ? "Reward unlocked" : "Tap to punch"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="h-12 rounded-full border border-hairline px-5 text-sm"
          >
            Reset card
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Live event feed
          </p>
          <ul className="mt-4 grid gap-3">
            {events.map((event) => (
              <li
                key={event.id}
                className="flex items-center justify-between gap-4 border-b border-hairline pb-3 text-sm last:border-0 last:pb-0"
              >
                <span>{event.label}</span>
                <span className="font-mono text-[11px] text-muted">{event.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="text-[15px] leading-7 text-muted">
            Buy 8 coffees, get the 9th free — brought into the 21st century. The
            card updates in Wallet, and the shop keeps the relationship after the
            guest leaves.
          </p>
          <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <AddToWallet passUrl={passUrl} verticalLabel="Ninth Cup Coffee" />
            <div className="hidden sm:block">{qr}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
