import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { LiveDemoStrip } from "@/components/LiveDemoStrip";
import { ShowcaseGrid } from "@/components/ShowcaseGrid";
import { WalletPass } from "@/components/WalletPass";
import { ninthCupPass } from "@/lib/passes";
import { getPassUrl } from "@/lib/wallet";

const STEPS = [
  {
    n: "01",
    title: "Scan on-site",
    copy: "A two-second Apple Wallet add. No app download, no account maze.",
  },
  {
    n: "02",
    title: "Stay connected",
    copy: "Live pass updates, tracked links, and offers that still work after people leave.",
  },
  {
    n: "03",
    title: "Prove attribution",
    copy: "See adds, retention, clicks, and redemptions while the activation is still warm.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            For agencies and consumer brands
          </p>
          <h1 className="mt-4 max-w-xl text-[2.35rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            The relationship should not end when someone walks away.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-muted">
            You hand out thousands of samples or run an unforgettable activation.
            The second a guest leaves, the connection disappears. wrunn turns
            those physical interactions into measurable, ongoing digital
            relationships through Apple Wallet passes — no app download.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/coffee"
              className="inline-flex h-12 items-center justify-center rounded-full bg-pine px-6 text-sm font-medium text-chalk"
            >
              Try the live demo
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-hairline bg-card px-6 text-sm font-medium text-ink"
            >
              Book a call
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-hairline bg-card">
          <div className="relative h-56 sm:h-64">
            <Image
              src="/photos/coffee-pour.jpg"
              alt="Friends lifting coffee drinks together"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="flex justify-center bg-chalk px-4 py-8">
            <WalletPass pass={ninthCupPass} />
          </div>
        </div>
      </section>

      <ShowcaseGrid />

      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          How it works
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Three steps from the floor to a lasting contact.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <article
              key={step.n}
              className="rounded-[24px] border border-hairline bg-card p-6"
            >
              <p className="font-mono text-[12px] tracking-[0.16em] text-pine">
                {step.n}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-muted">{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <LiveDemoStrip coffeePassUrl={getPassUrl("coffee")} />

      <section id="contact" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Book a demo
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tell us about the next activation.
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-7 text-muted">
            Share a few details and we will set up a walkthrough for coffee,
            sampling, festival, or retail programs.
          </p>
        </div>
        <div className="rounded-[28px] border border-hairline bg-card p-6 sm:p-8">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
