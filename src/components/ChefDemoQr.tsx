import QRCode from "qrcode";
import { ChefDemoPassLink } from "@/components/ChefDemoPassLink";
import { PRIVATE_CHEF_DEMO_PASS_URL } from "@/lib/wallet";

export async function ChefDemoQr() {
  const svg = await QRCode.toString(PRIVATE_CHEF_DEMO_PASS_URL, {
    type: "svg",
    margin: 2,
    width: 160,
    errorCorrectionLevel: "M",
    color: {
      dark: "#000000",
      light: "#FFFFFF",
    },
  });

  return <ChefDemoPassLink href={PRIVATE_CHEF_DEMO_PASS_URL} svg={svg} />;
}
