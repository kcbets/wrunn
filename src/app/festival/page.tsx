import type { Metadata } from "next";
import { CustomPassForm } from "@/components/CustomPassForm";
import { FestivalExperience } from "@/components/FestivalExperience";
import { QrMark } from "@/components/QrMark";
import { VerticalExperience } from "@/components/VerticalExperience";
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
      <VerticalExperience
        eyebrow="Festival and sponsor"
        title="Keep the weekend useful after the first scan."
        subtitle="Push a live perk, redeem sponsor offers, and keep the pass current through the weekend."
        passUrl={passUrl}
        verticalLabel="Festival sponsor"
        qr={<QrMark value={qrValue} />}
        demo={<FestivalExperience />}
        pass={{
          brand: "Mesa Sound ’27",
          stampsLabel: "TIER",
          stampsValue: "VIP",
          stripSrc: "/photos/festival-crowd.jpg",
          stripAlt: "Concert crowd facing the stage",
          pill: "Sponsor lounge open",
          leftField: { label: "SET", value: "21:40" },
          rightField: { label: "GATE", value: "North" },
          qrValue,
          code: "MESA-VIP-2701",
        }}
      />
      <CustomPassForm />
    </main>
  );
}
