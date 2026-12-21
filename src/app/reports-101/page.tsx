import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Reports 101",
  description:
    "How an Apple Wallet pass reports back, shown with the Kitsé Kitchen example of three neighborhood chefs.",
};

const CHEFS = [
  {
    name: "Chef Maria",
    cuisine: "Oaxacan",
    neighborhood: "East LA",
    portrait: "/photos/reports/maria.jpg",
    dish: "/photos/reports/mole.jpg",
    dishAlt: "Example bowl of Oaxacan mole negro with tortillas",
    pill: "New this weekend",
    menu: "Oaxacan mole negro & handmade tortillas",
    order: "Order from Maria",
    menuLabel: "See her menu",
  },
  {
    name: "Chef Ji-Hoon",
    cuisine: "Korean meal prep",
    neighborhood: "Koreatown",
    portrait: "/photos/reports/jihoon.jpg",
    dish: "/photos/reports/meal-prep.jpg",
    dishAlt: "Example Korean meal prep bowls",
    pill: "Meal prep drop · Monday",
    menu: "Weekly Korean meal prep, five meals",
    order: "Order from Ji-Hoon",
    menuLabel: "See his menu",
  },
  {
    name: "Chef Nonna Rosa",
    cuisine: "Italian",
    neighborhood: "Highland Park",
    portrait: "/photos/reports/rosa.jpg",
    dish: "/photos/reports/pappardelle.jpg",
    dishAlt: "Example plate of Sunday ragù and fresh pappardelle",
    pill: "Sunday ragù is back",
    menu: "Sunday ragù & fresh pappardelle",
    order: "Order from Rosa",
    menuLabel: "See her menu",
  },
] as const;

const STEPS = [
  {
    n: "01",
    title: "Add your favorite chef",
    body: "One tap on the chef's profile or order confirmation on kitse.co, or a tap-or-scan card tucked in the meal bag. No app to download. Android gets a web version.",
  },
  {
    n: "02",
    title: "The chef updates their pass",
    body: "When that chef posts a new dish, a weekend special, a meal prep drop, or a note for regulars, their pass updates on customers' phones, with an optional lock-screen alert.",
  },
  {
    n: "03",
    title: "One-tap reorder, fully tracked",
    body: "Regulars tap straight through to order from that chef again. Kitsé sees every add, removal, and tap, by chef and by source: kitse.co or the bag card.",
  },
] as const;

const SIGNALS = [
  {
    title: "Passes added",
    body: "Each door has its own tracked link, so the report splits site adds from bag-card adds, and can even separate a batch of cards.",
  },
  {
    title: "Still in Wallet",
    body: "Adds and removals show who kept the pass. Apple does not report a casual open or a glance at the lock screen.",
  },
  {
    title: "Button taps",
    body: "Recipe, video, rating, next week's menu, the chef page, and share each pass through a tracked link, then open the real page.",
  },
  {
    title: "By chef and by source",
    body: "Because each chef has a pass of their own, taps and reorders can be read by chef, by dish, and by where the pass came from.",
  },
] as const;

export default function ReportsPage() {
  return (
    <main className="bg-chalk text-ink">
      <section className="mx-auto grid max-w-[1312px] gap-8 px-5 pb-6 pt-12 sm:px-10 lg:grid-cols-[1.35fr_0.8fr] lg:items-end lg:px-16 lg:pt-16">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-pine">Reports 101</p>
          <h1 className="font-serif mt-4 text-[46px] leading-[0.96] tracking-[-0.03em] text-ink sm:text-[68px] lg:text-[80px]">
            What a pass
            <br />
            reports back.
          </h1>
        </div>
        <div>
          <p className="text-[17px] leading-[1.55] text-ink/80 sm:text-[18px]">
            Kitsé is a marketplace of permitted neighborhood home chefs across LA. Instead of one generic brand pass, each chef gets their own Apple Wallet pass, so regulars hear from them directly.
          </p>
          <p className="mt-4 text-[14px] leading-[1.5] text-muted">
            Chefs, dishes, and photos on this page are illustrative examples.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1312px] px-5 py-8 sm:px-10 lg:px-16" aria-label="Example Kitsé chefs">
        <div className="grid gap-5 lg:grid-cols-3">
          {CHEFS.map((chef, index) => (
            <article key={chef.name} className="overflow-hidden rounded-[28px] bg-[#241c18] text-white shadow-[0_22px_50px_-28px_rgba(15,61,46,0.55)]">
              <div className="relative aspect-[5/4.15]">
                <Image
                  src={chef.portrait}
                  alt={`${chef.name}, ${chef.cuisine}, ${chef.neighborhood}. Example portrait.`}
                  fill
                  unoptimized
                  priority={index === 0}
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="relative z-10 -mt-14 px-3 pb-3">
                <div className="rounded-[22px] bg-white p-3 text-ink shadow-[0_12px_30px_-18px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/45">
                    <span>Kitsé</span>
                    <span className="text-right">
                      Neighborhood
                      <span className="mt-0.5 block text-[13px] font-semibold normal-case tracking-normal text-ink">
                        {chef.neighborhood}
                      </span>
                    </span>
                  </div>
                  <div className="relative mt-3 h-[92px] overflow-hidden rounded-2xl">
                    <Image src={chef.dish} alt={chef.dishAlt} fill unoptimized className="object-cover" sizes="360px" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink">
                      {chef.pill}
                    </span>
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/45">Your chef</p>
                      <p className="mt-1 text-[16px] font-semibold leading-tight">{chef.name}</p>
                      <p className="mt-1 text-[13px] leading-snug text-ink/70">{chef.menu}</p>
                    </div>
                    <Image
                      src="/photos/reports/example-qr.png"
                      alt=""
                      width={64}
                      height={64}
                      unoptimized
                      className="h-16 w-16 shrink-0"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[13px] font-semibold text-pine">
                    <span>{chef.order}</span>
                    <span>{chef.menuLabel}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-2 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>Each chef&apos;s pass carries their own photo, menu, and reorder button.</p>
          <p>Example chefs and dishes.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1312px] gap-8 px-5 py-12 sm:px-10 lg:grid-cols-3 lg:px-16 lg:py-16">
        {STEPS.map((step) => (
          <div key={step.n}>
            <p className="font-serif text-[28px] text-pine">{step.n}</p>
            <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.02em]">{step.title}</h2>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-ink/75">{step.body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1312px] px-5 pb-12 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 rounded-[28px] bg-pine px-5 py-6 text-chalk sm:flex-row sm:items-center sm:px-7">
          <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-white/10">
            <Image src="/photos/reports/bag.jpg" alt="Example meal bag with a tap-or-scan card" fill unoptimized className="object-cover object-[72%_center]" />
          </div>
          <div className="flex-1">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Two ways onto the phone.</h2>
            <p className="mt-2 max-w-[720px] text-[15.5px] leading-[1.55] text-chalk/85">
              The Add to Apple Wallet button on kitse.co and the card in the bag each carry their own tracked link, so Kitsé knows which chefs&apos; customers keep the pass and where they came from.
            </p>
          </div>
          <p className="text-[13px] leading-snug text-chalk/70 sm:max-w-[180px] sm:text-right">
            Kitsé × Wallet Pass
            <span className="mt-1 block">Chefs, dishes, and photos are examples.</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1312px] px-5 py-8 sm:px-10 lg:px-16 lg:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-pine">The report</p>
            <h2 className="font-serif mt-3 text-[40px] leading-[1.02] tracking-[-0.03em] sm:text-[52px]">
              What gets counted.
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.5] text-muted">
            Example numbers below are illustrations from the Kitsé walkthrough, not a live report and not a wrunn case study.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SIGNALS.map((signal) => (
            <div key={signal.title} className="rounded-[24px] border border-hairline bg-white p-6">
              <h3 className="text-[18px] font-semibold">{signal.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-ink/75">{signal.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["420", "Passes added", "260 from kitse.co, 160 from bag cards"],
            ["88%", "Still in Wallet", "After 4 weeks, 370 of 420"],
            ["190 vs 120", "Recipe vs. video", "Button taps, weeks 1 to 4"],
            ["74", "Top recipe views", "Korean bibimbap, week 2"],
            ["4.7", "Avg. meal rating", "From 96 example answers"],
          ].map(([value, label, note]) => (
            <div key={label} className="rounded-[22px] bg-white px-4 py-5">
              <p className="text-[28px] font-semibold tracking-[-0.03em] text-pine">{value}</p>
              <p className="mt-1 text-[14px] font-semibold">{label}</p>
              <p className="mt-2 text-[13px] leading-snug text-muted">{note}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-white px-5 py-4 text-[14.5px] leading-[1.55] text-ink/75">
          One honest limit: Apple does not report when someone simply opens or looks at a pass, or sees a banner. What the report shows is what people do: passes added and removed, card scans, and every button tap.
        </p>
      </section>

      <section className="mx-auto flex max-w-[1312px] flex-col gap-4 px-5 pb-20 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <div>
          <h2 className="text-[20px] font-semibold">Open the source guides</h2>
          <p className="mt-1 text-[14.5px] text-muted">The same example, as designed for print.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/guides/kitse-chef-passes.pdf"
            className="inline-flex h-12 items-center justify-center rounded-full bg-pine px-5 text-[15px] font-semibold text-white"
          >
            Chef pass showcase
          </a>
          <a
            href="/guides/kitse-wallet-pass.pdf"
            className="inline-flex h-12 items-center justify-center rounded-full border border-pine px-5 text-[15px] font-semibold text-pine"
          >
            Reporting explainer
          </a>
        </div>
      </section>
    </main>
  );
}
