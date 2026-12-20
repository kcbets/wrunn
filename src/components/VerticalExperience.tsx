import type { ReactNode } from "react";
import { AppleWalletButton } from "@/components/AppleWalletButton";
import { EditorialPass, type EditorialPassProps } from "@/components/EditorialPass";
import { PhoneFrame } from "@/components/PhoneFrame";

export function VerticalExperience({
  eyebrow,
  title,
  subtitle,
  passUrl,
  verticalLabel,
  pass,
  qr,
  demo,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  passUrl: string | null;
  verticalLabel: string;
  pass: EditorialPassProps;
  qr: ReactNode;
  demo: ReactNode;
}) {
  return (
    <>
      <section className="mx-auto grid max-w-[1312px] items-center gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_520px] lg:gap-[72px] lg:px-16">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">{eyebrow}</p>
          <h1 className="font-serif mt-4 text-[48px] leading-[0.99] tracking-[-0.022em] sm:text-[68px]">
            {title}
          </h1>
          <p className="mt-7 max-w-[520px] text-[19px] leading-[1.58] text-muted">{subtitle}</p>
          <div className="mt-11 flex flex-wrap items-center gap-7">
            <AppleWalletButton passUrl={passUrl} verticalLabel={verticalLabel} />
            <a href="#demo" className="text-[16px] font-medium">
              Try the live demo ↓
            </a>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(15,61,46,0.12)_0%,rgba(15,61,46,0.04)_45%,rgba(15,61,46,0)_70%)]" />
          <PhoneFrame label={`iPhone showing the ${verticalLabel} pass`}>
            <EditorialPass {...pass} />
          </PhoneFrame>
        </div>
      </section>
      <section id="demo" className="border-t border-hairline px-5 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1312px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>{demo}</div>
          <div className="flex flex-col items-center gap-8">
            <EditorialPass {...pass} className="w-full max-w-[366px]" />
            <div className="hidden sm:block">{qr}</div>
          </div>
        </div>
      </section>
    </>
  );
}
