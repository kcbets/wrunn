import type { Metadata } from "next";
import { CoffeeExperience } from "@/components/CoffeeExperience";
import { CustomPassForm } from "@/components/CustomPassForm";
import { QrMark } from "@/components/QrMark";
import { getPassQrValue, getPassUrl } from "@/lib/wallet";

export const metadata: Metadata = {
  title: "Ninth Cup Coffee demo",
  description:
    "The experience ends. The relationship continues. Add the Ninth Cup Coffee pass to Apple Wallet and punch the 9th cup.",
};

export default function CoffeePage() {
  const passUrl = getPassUrl("coffee") ?? "https://www.campusrun.network/c/ninth-cup-coffee-0001-sr5a";
  const qrValue = getPassQrValue("coffee", "/coffee");

  return (
    <main>
      <CoffeeExperience passUrl={passUrl} qr={<QrMark value={qrValue} />} />
      <CustomPassForm />
    </main>
  );
}
