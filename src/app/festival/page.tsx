import type { Metadata } from "next";
import Image from "next/image";
import { FestivalDemo } from "@/components/FestivalDemo";
import { QrMark } from "@/components/QrMark";
import { getPassQrValue, getPassUrl } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "Festival and sponsor demo",
  description:
    "A live festival and sponsor pass with schedule drops, perk updates, and redemption tracking.",
};

export default function FestivalPage() {
  const passUrl = getPassUrl("festival");
  const qrValue = getPassQrValue("festival", "/festival");

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Festival and sponsor demo
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Keep the weekend useful after the first scan.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-8 text-muted">
          Built for festival producers and brand sponsors. Push a live perk,
          redeem sponsor offers, and keep the pass current through the weekend.
        </p>
      </section>

      <section className="relative mx-auto mb-12 h-56 max-w-6xl overflow-hidden rounded-[28px] sm:mx-8 sm:h-72 lg:mx-auto">
        <Image
          src="/photos/concert-hands.jpg"
          alt="Concert crowd filming the stage on phones"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <FestivalDemo passUrl={passUrl} qr={<QrMark value={qrValue} />} />
      </section>
    </main>
  );
}
