import type { Metadata } from "next";
import Image from "next/image";
import { CoffeeDemo } from "@/components/CoffeeDemo";
import { QrMark } from "@/components/QrMark";
import { getPassQrValue, getPassUrl } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "Ninth Cup Coffee demo",
  description:
    "Buy 8 coffees, get the 9th free — brought into Apple Wallet. Punch the card, watch it update, and keep the guest relationship.",
};

export default function CoffeePage() {
  const passUrl = getPassUrl("coffee");
  const qrValue = getPassQrValue("coffee", "/coffee");

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Coffee continuity demo
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Buy 8 coffees, get the 9th free — brought into the 21st century.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-8 text-muted">
          Ninth Cup Coffee keeps the paper punch card, then puts it in Apple
          Wallet. Tap to punch, watch the pass update, and follow the live event
          feed.
        </p>
      </section>

      <section className="relative mx-auto mb-12 h-56 max-w-6xl overflow-hidden rounded-[28px] sm:mx-8 sm:h-72 lg:mx-auto">
        <Image
          src="/photos/latte.jpg"
          alt="Iced coffee on a cafe counter"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <CoffeeDemo
          passUrl={passUrl}
          qr={<QrMark value={qrValue} />}
        />
      </section>
    </main>
  );
}
