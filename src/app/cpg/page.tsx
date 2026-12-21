import type { Metadata } from "next";
import { CpgExperience } from "@/components/CpgExperience";
import { CustomPassForm } from "@/components/CustomPassForm";
import { QrMark } from "@/components/QrMark";
import { VerticalExperience } from "@/components/VerticalExperience";
import { getPassQrValue, getPassUrl } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "CPG sampling demo",
  description:
    "Turn a sample handoff into a Wallet pass, a store offer, and a relationship that lasts past the event.",
};

export default function CpgPage() {
  const passUrl = getPassUrl("cpg");
  const qrValue = getPassQrValue("cpg", "/cpg");

  return (
    <main>
      <VerticalExperience
        eyebrow="CPG sampling"
        title="Walk into the wrap-up with more than a can count."
        subtitle="Hand a sample, invite the guest to add a pass, and unlock a store offer while the product is still in their hand."
        passUrl={passUrl}
        verticalLabel="CPG sampling"
        qr={<QrMark value={qrValue} />}
        demo={<CpgExperience />}
        pass={{
          brand: "Tidewater",
          stampsLabel: "CAN",
          stampsValue: "04",
          stripSrc: "/photos/sparkling.jpg",
          stripAlt: "Unlabeled sparkling water bottle",
          pill: "Sample unlocked",
          leftField: { label: "OFFER", value: "Store unlock" },
          rightField: { label: "FIND", value: "Nearby" },
          qrValue,
          code: "TIDE-SAMP-0411",
        }}
      />
      <CustomPassForm />
    </main>
  );
}
