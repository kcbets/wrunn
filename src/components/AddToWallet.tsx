"use client";

import { useEffect, useState } from "react";

type AddToWalletProps = {
  passUrl: string | null;
  verticalLabel: string;
};

export function AddToWallet({ passUrl, verticalLabel }: AddToWalletProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (passUrl) {
    return (
      <a
        href={passUrl}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-chalk transition-colors hover:bg-pine"
      >
        <WalletGlyph />
        Add to Apple Wallet
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-chalk transition-colors hover:bg-pine"
      >
        <WalletGlyph />
        Add to Apple Wallet
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wallet-preview-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-[0_24px_80px_rgba(10,38,29,0.2)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Live pass preview
            </p>
            <h2
              id="wallet-preview-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-ink"
            >
              {verticalLabel} pass is ready to connect
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">
              This button and the desktop QR code already point at the shared
              Apple Wallet link. Drop the signed `.pkpass` URL into the matching
              Vercel environment variable and every Add to Apple Wallet action
              will serve the real pass with no code change.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-pine px-5 text-sm font-medium text-chalk"
            >
              Keep exploring the demo
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function WalletGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="1.5" y="4" width="15" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 7.2h15" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12.6" cy="11.1" r="1.1" fill="currentColor" />
    </svg>
  );
}
