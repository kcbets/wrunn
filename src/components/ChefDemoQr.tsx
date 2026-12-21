import QRCode from "qrcode";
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

  return (
    <a
      href={PRIVATE_CHEF_DEMO_PASS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the private chef demo pass"
      className="inline-flex h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[6px] bg-white"
    >
      <span
        className="block h-full w-full [&_svg]:block [&_svg]:h-full [&_svg]:w-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </a>
  );
}
