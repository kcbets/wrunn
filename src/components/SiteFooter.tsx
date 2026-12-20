import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-chalk">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Link href="/" className="inline-block text-pine" aria-label="wrunn home">
            <Wordmark className="h-5 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Physical interactions, kept as ongoing customer relationships.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink">
          <Link href="/coffee" className="hover:text-pine">
            Coffee
          </Link>
          <Link href="/cpg" className="hover:text-pine">
            CPG
          </Link>
          <Link href="/festival" className="hover:text-pine">
            Festival
          </Link>
          <a href="https://wrunn.com" className="hover:text-pine">
            wrunn.com
          </a>
        </div>
      </div>
    </footer>
  );
}
