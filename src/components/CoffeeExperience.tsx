"use client";

import { useState, type ReactNode } from "react";
import { AppleWalletButton } from "@/components/AppleWalletButton";
import { EditorialPass } from "@/components/EditorialPass";
import { PhoneFrame } from "@/components/PhoneFrame";

const DRINKS = ["Cortado", "Oat Matcha", "Cold Brew"] as const;

export function CoffeeExperience({
  passUrl,
  qr,
}: {
  passUrl: string;
  qr: ReactNode;
}) {
  const [drink, setDrink] = useState<(typeof DRINKS)[number]>("Cortado");
  const [unlocked, setUnlocked] = useState(false);
  const [pending, setPending] = useState(false);

  function order() {
    if (unlocked || pending) return;
    setPending(true);
    window.setTimeout(() => {
      setUnlocked(true);
      setPending(false);
    }, 700);
  }

  function reset() {
    setUnlocked(false);
    setPending(false);
  }

  const stamps = unlocked ? 9 : 8;

  return (
    <>
      <section className="mx-auto grid max-w-[1312px] items-center gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_520px] lg:gap-[72px] lg:px-16 lg:py-10">
        <div>
          <h1 className="font-serif text-[52px] leading-[0.99] tracking-[-0.022em] sm:text-[72px] lg:text-[80px]">
            The experience ends.
            <br />
            The relationship
            <br />
            continues.
          </h1>
          <p className="mt-7 max-w-[520px] text-[19px] leading-[1.58] text-muted">
            Remember paper coffee punch cards — buy eight, get the ninth free? We brought them into Apple Wallet so every real-world moment stays in your customer&apos;s pocket.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-7">
            <AppleWalletButton passUrl={passUrl} verticalLabel="Ninth Cup Coffee" />
            <a href="#demo" className="text-[16px] font-medium">
              Try the live demo ↓
            </a>
          </div>
          <p className="mt-4 text-[13.5px] text-muted">
            Add the sample pass to your iPhone, or test the 9th-cup punch below.
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(15,61,46,0.12)_0%,rgba(15,61,46,0.04)_45%,rgba(15,61,46,0)_70%)]" />
          <PhoneFrame label="iPhone showing the Ninth Cup Coffee pass in Apple Wallet">
            <div className="mb-3 flex items-center justify-between px-1.5 text-[15px] text-ink/55">
              <span className="font-semibold text-[#0a64d8]">Done</span>
              <span className="flex h-[26px] w-[26px] items-center justify-center gap-0.5 rounded-full bg-ink/5">
                <i className="h-[3px] w-[3px] rounded-full bg-ink/70" />
                <i className="h-[3px] w-[3px] rounded-full bg-ink/70" />
                <i className="h-[3px] w-[3px] rounded-full bg-ink/70" />
              </span>
            </div>
            <EditorialPass
              brand="Ninth Cup Coffee"
              stampsValue="8 / 9"
              stripSrc="/photos/latte.jpg"
              stripAlt="Latte on a cafe counter"
              pill="1 away from a free coffee"
              punches={{ filled: 8, total: 9, freeIndex: 9 }}
              leftField={{ label: "MEMBER", value: "Guest Pass" }}
              rightField={{ label: "NEXT REWARD", value: "9th Cup Free" }}
              qrValue={passUrl}
              code="NINTH-CUP-DEMO-089"
            />
          </PhoneFrame>
        </div>
      </section>

      <section id="demo" className="border-t border-hairline px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1312px]">
          <h2 className="font-serif text-center text-[42px] leading-[1.04] tracking-tight sm:text-[58px]">
            Pretend to order your 9th coffee.
          </h2>

          <div className="mt-16 grid overflow-hidden rounded-[20px] border border-hairline bg-card shadow-[0_30px_70px_-50px_rgba(10,38,29,0.25)] lg:grid-cols-2">
            <div className="flex flex-col p-8 sm:p-12">
              <h3 className="font-serif text-[30px] tracking-tight">Ninth Cup Coffee</h3>
              <p className="mt-2 text-[15px] text-muted">
                {unlocked ? "Your card just hit 9 of 9 stamps." : "Your card is at 8 of 9 stamps."}
              </p>

              <div className="mt-9 flex flex-col gap-2.5" role="radiogroup" aria-label="Choose a drink">
                {DRINKS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    role="radio"
                    aria-checked={drink === name}
                    onClick={() => setDrink(name)}
                    className={`flex h-[74px] items-center gap-4 rounded-[14px] border px-4 text-left ${
                      drink === name ? "border-ink shadow-[inset_0_0_0_1px_#0A261D]" : "border-hairline"
                    }`}
                  >
                    <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[11px] bg-[#eef3ef] text-pine">
                      ●
                    </span>
                    <span className="flex-1 text-[16px] font-medium">{name}</span>
                    <span
                      className={`h-5 w-5 rounded-full border ${
                        drink === name ? "border-ink bg-ink" : "border-hairline"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={order}
                disabled={unlocked || pending}
                className="mt-7 h-14 rounded-xl bg-ink text-[16px] font-medium text-chalk disabled:opacity-70"
              >
                {pending ? "Punching pass…" : "Place pretend order & punch pass"}
              </button>

              <div className="mt-9 space-y-4">
                <Step
                  done={unlocked || pending}
                  title="Step 1 · Order placed"
                  detail={
                    unlocked || pending
                      ? `${drink} · counted as your 9th cup`
                      : "Waiting for your pretend order"
                  }
                />
                <Step
                  done={unlocked}
                  title="Step 2 · Pass updated in Apple Wallet"
                  detail="9 / 9 · Free coffee unlocked, with a notification on the lock screen"
                />
                {unlocked ? (
                  <button type="button" onClick={reset} className="text-[14px] text-muted">
                    ↺ Reset to 8/9
                  </button>
                ) : null}
              </div>
            </div>

            <div className="relative flex flex-col items-center border-t border-hairline bg-[#eef3ef] px-6 py-10 lg:border-l lg:border-t-0">
              <div
                className={`mb-2 w-full max-w-[472px] rounded-[22px] border border-hairline bg-white p-3.5 shadow-[0_22px_44px_-20px_rgba(10,38,29,0.28)] transition ${
                  unlocked ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
                }`}
              >
                <div className="flex gap-3">
                  <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] bg-pine text-[12px] font-semibold text-chalk">
                    N
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <b className="text-[15px]">Ninth Cup Coffee</b>
                      <span className="text-[13px] text-muted">now</span>
                    </div>
                    <p className="text-[15px] leading-snug">
                      Your 9th coffee is on us. Show your pass at the counter.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 w-full max-w-[366px]">
                <EditorialPass
                  brand="Ninth Cup Coffee"
                  stampsValue={`${stamps} / 9`}
                  stripSrc="/photos/latte.jpg"
                  stripAlt="Latte on a cafe counter"
                  pill={unlocked ? `FREE ${drink.toUpperCase()} UNLOCKED` : "1 away from a free coffee"}
                  reward={unlocked}
                  punches={{ filled: stamps, total: 9, freeIndex: 9 }}
                  leftField={{ label: "MEMBER", value: "Guest Pass" }}
                  rightField={{
                    label: unlocked ? "REWARD" : "NEXT REWARD",
                    value: unlocked ? `Free ${drink} Unlocked` : "9th Cup Free",
                  }}
                  qrValue={passUrl}
                  code={unlocked ? "REDEEM AT COUNTER" : "NINTH-CUP-DEMO-089"}
                  goldQr={unlocked}
                />
              </div>

              <div className="mt-8 hidden sm:block">{qr}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Step({
  done,
  title,
  detail,
}: {
  done: boolean;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex gap-3">
      <span
        className={`mt-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border text-[11px] ${
          done ? "border-mint bg-mint text-ink" : "border-hairline bg-card"
        }`}
      >
        {done ? "✓" : ""}
      </span>
      <div>
        <p className={`text-[15px] ${done ? "font-medium" : "text-muted"}`}>{title}</p>
        <p className="text-[13.5px] text-muted">{detail}</p>
      </div>
    </div>
  );
}
