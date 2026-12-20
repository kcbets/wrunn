import Image from "next/image";
import { WalletPass } from "@/components/WalletPass";
import {
  atelierPass,
  dapsPass,
  mesaPass,
  ninthCupPass,
  solisPass,
} from "@/lib/passes";

const ITEMS = [
  {
    eyebrow: "Past partner",
    title: "Daps",
    copy: "A festival activation pass that stays on the guest’s phone after the gates close.",
    photo: "/photos/festival-lights.jpg",
    alt: "Festival crowd under stage lights",
    pass: dapsPass,
    reverse: false,
  },
  {
    eyebrow: "Coffee continuity",
    title: "Ninth Cup Coffee",
    copy: "An 8-punch card that lives in Apple Wallet and updates with every visit.",
    photo: "/photos/coffee-shop.jpg",
    alt: "Warm cafe interior with a lit coffee sign",
    pass: ninthCupPass,
    reverse: true,
  },
  {
    eyebrow: "Brand concept",
    title: "Solis Citrus",
    copy: "A canned beverage drop that turns a sample into a store offer and a lasting contact.",
    photo: "/photos/citrus.jpg",
    alt: "Citrus fruit arranged around a glass bottle",
    pass: solisPass,
    reverse: false,
  },
  {
    eyebrow: "Brand concept",
    title: "Mesa Sound ’27",
    copy: "A VIP and sponsor pass with live perks, schedule drops, and redemption tracking.",
    photo: "/photos/outdoor-event.jpg",
    alt: "Outdoor concert with confetti over the crowd",
    pass: mesaPass,
    reverse: true,
  },
  {
    eyebrow: "Brand concept",
    title: "Atelier North",
    copy: "A boutique pop-up pass for holds, return visits, and the relationship after the floor clears.",
    photo: "/photos/boutique.jpg",
    alt: "Boutique clothing shop interior",
    pass: atelierPass,
    reverse: false,
  },
];

export function ShowcaseGrid() {
  return (
    <section id="showcase" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Showcase
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          The activation, then the pass that stays.
        </h2>
        <p className="mt-4 text-[16px] leading-7 text-muted">
          Each pairing puts the physical moment next to the Apple Wallet card a
          guest actually keeps.
        </p>
      </div>

      <div className="mt-12 grid gap-6">
        {ITEMS.map((item) => (
          <article
            key={item.title}
            className="overflow-hidden rounded-[28px] border border-hairline bg-card"
          >
            <div
              className={`grid md:grid-cols-2 ${item.reverse ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="relative min-h-[240px] md:min-h-[420px]">
                <Image
                  src={item.photo}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-8 bg-chalk px-6 py-8 sm:px-10 sm:py-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-7 text-muted">
                    {item.copy}
                  </p>
                </div>
                <div className="flex justify-center md:justify-start">
                  <WalletPass pass={item.pass} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
