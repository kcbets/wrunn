"use client";

import { useState, type ReactNode } from "react";
import { AddToWallet } from "@/components/AddToWallet";
import { WalletPass } from "@/components/WalletPass";
import { cpgPass, type PassTheme } from "@/lib/passes";

type Stage = "idle" | "sampled" | "unlocked";

export function CpgDemo({
  passUrl,
  qr,
}: {
  passUrl: string | null;
  qr: ReactNode;
}) {
  const [stage, setStage] = useState<Stage>("idle");
  const [samples, setSamples] = useState(0);
  const [adds, setAdds] = useState(0);
  const [unlocks, setUnlocks] = useState(0);
  const [lookups, setLookups] = useState(0);

  const pass: PassTheme = {
    ...cpgPass,
    primary: {
      label: "SAMPLE",
      value:
        stage === "idle" ? "Waiting" : stage === "sampled" ? "Seltzer" : "Offer unlocked",
    },
    secondary: [
      { label: "COUPON", value: stage === "unlocked" ? "Ready" : "Locked" },
      { label: "STORE", value: lookups > 0 ? "Mapped" : "Locator" },
    ],
  };

  function handSample() {
    setSamples((value) => value + 1);
    setStage("sampled");
  }

  function addPass() {
    if (stage === "idle") return;
    setAdds((value) => value + 1);
    setStage("unlocked");
    setUnlocks((value) => value + 1);
  }

  function findStore() {
    if (stage !== "unlocked") return;
    setLookups((value) => value + 1);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <div className="flex flex-col items-center gap-6">
        <WalletPass pass={pass} />
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handSample}
            className="h-12 rounded-full bg-pine px-5 text-sm font-medium text-chalk"
          >
            Hand a sample
          </button>
          <button
            type="button"
            onClick={addPass}
            className="h-12 rounded-full border border-hairline px-5 text-sm"
          >
            Guest adds pass
          </button>
          <button
            type="button"
            onClick={findStore}
            className="h-12 rounded-full border border-hairline px-5 text-sm"
          >
            Open store locator
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            This demo session
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-4">
            {[
              ["Samples handed", samples],
              ["Passes added", adds],
              ["Offers unlocked", unlocks],
              ["Store lookups", lookups],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-chalk px-4 py-3">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-mono text-2xl text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-muted">
            These counts come from the taps on this page. They show how a wrap-up
            can move past a can count.
          </p>
        </div>

        <div className="rounded-[24px] border border-hairline bg-card p-6">
          <p className="text-[15px] leading-7 text-muted">
            Hand out the sample, invite the guest to add the pass, and unlock a
            coupon plus a store locator while the product is still in their hand.
          </p>
          <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <AddToWallet passUrl={passUrl} verticalLabel="CPG sampling" />
            <div className="hidden sm:block">{qr}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
