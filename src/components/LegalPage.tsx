import type { ReactNode } from "react";
import Link from "next/link";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="bg-chalk text-ink">
      <article className="mx-auto max-w-[720px] px-5 py-16 sm:px-10 sm:py-20">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-pine">Legal</p>
        <h1 className="font-serif mt-4 text-[42px] leading-[1.05] tracking-[-0.03em] sm:text-[56px]">
          {title}
        </h1>
        <p className="mt-4 text-[14px] text-muted">Effective December 2026</p>
        <div className="mt-10 space-y-8 text-[16px] leading-[1.7] text-ink/80">{children}</div>
        <p className="mt-12 border-t border-hairline pt-6 text-[14px] text-muted">
          Questions can be sent through the{" "}
          <Link href="/reports-101#custom" className="font-medium text-pine underline-offset-2 hover:underline">
            contact form
          </Link>
          .
        </p>
      </article>
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
