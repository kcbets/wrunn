import type { Metadata } from "next";
import Image from "next/image";
import { CpgDemo } from "@/components/CpgDemo";
import { QrMark } from "@/components/QrMark";
import { getPassQrValue, getPassUrl } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "CPG sampling demo",
  description:
    "Turn a sample handoff into a Wallet pass, a store offer, and attribution a wrap-up meeting can actually use.",
};

export default function CpgPage() {
  const passUrl = getPassUrl("cpg");
  const qrValue = getPassQrValue("cpg", "/cpg");

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          CPG sampling demo
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Walk into the wrap-up with more than a can count.
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-8 text-muted">
          Built for CPG marketing directors and experiential agencies. Hand a
          sample, invite the guest to add a pass, unlock a coupon and store
          locator, then review the session attribution.
        </p>
      </section>

      <section className="relative mx-auto mb-12 h-56 max-w-6xl overflow-hidden rounded-[28px] sm:mx-8 sm:h-72 lg:mx-auto">
        <Image
          src="/photos/sparkling.jpg"
          alt="Unlabeled sparkling water bottle on a dark surface"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <CpgDemo passUrl={passUrl} qr={<QrMark value={qrValue} />} />
      </section>
    </main>
  );
}
