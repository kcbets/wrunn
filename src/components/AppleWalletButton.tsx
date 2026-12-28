"use client";

import { useState } from "react";
import { pagePath, trackEvent } from "@/lib/analytics";

export function AppleWalletButton({
  passUrl,
  verticalLabel,
}: {
  passUrl: string | null;
  verticalLabel: string;
}) {
  const [open, setOpen] = useState(false);

  function trackAdd() {
    trackEvent("Wallet Pass Add Clicked", {
      page: pagePath(),
      vertical: verticalLabel,
      live_pass: Boolean(passUrl),
    });
  }

  const button = (
    <>
      <WalletMark />
      <span className="flex flex-col text-left leading-none">
        <small className="text-[10.5px] font-medium opacity-90">Add to</small>
        <b className="mt-0.5 text-[18.5px] font-medium tracking-tight">Apple Wallet</b>
      </span>
    </>
  );

  if (passUrl) {
    return (
      <a
        href={passUrl}
        className="inline-flex h-[58px] items-center gap-3 rounded-[11px] border border-white/20 bg-black px-[18px] text-white transition-colors hover:bg-[#1a1a1a]"
        onClick={trackAdd}
      >
        {button}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          trackAdd();
          setOpen(true);
        }}
        className="inline-flex h-[58px] items-center gap-3 rounded-[11px] border border-white/20 bg-black px-[18px] text-white transition-colors hover:bg-[#1a1a1a]"
      >
        {button}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 sm:items-center" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-[0_24px_80px_rgba(10,38,29,0.2)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Live pass preview</p>
            <h2 className="font-serif mt-2 text-3xl tracking-tight">{verticalLabel} pass is ready to connect</h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">
              Drop the signed pass URL into the matching Vercel environment variable and this button will serve the real Apple Wallet pass.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-pine px-5 text-sm font-medium text-chalk"
            >
              Keep exploring the demo
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function WalletMark() {
  return (
    <svg viewBox="0 0 48 36" className="h-7 w-9" aria-hidden="true">
      <rect x="0.5" y="1" width="47" height="34" rx="5" fill="#F2F1EE" />
      <rect x="0.5" y="1" width="47" height="8" fill="#3B8BFF" />
      <rect x="0.5" y="5" width="47" height="7.5" fill="#43C463" />
      <rect x="0.5" y="8.8" width="47" height="7" fill="#FFC928" />
      <rect x="0.5" y="12.4" width="47" height="6.5" fill="#FF5A4E" />
      <path d="M0.5 15.6h14.4c2 0 2.7 1.5 3.5 3.4 1 2.4 3 3.7 5.6 3.7s4.6-1.3 5.6-3.7c.8-1.9 1.5-3.4 3.5-3.4h14.4V35H0.5z" fill="#E9E7E2" />
      <rect x="0.5" y="1" width="47" height="34" rx="5" fill="none" stroke="rgba(255,255,255,.35)" />
    </svg>
  );
}
