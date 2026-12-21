import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export function HomeFooter({ onBook }: { onBook: () => void }) {
  return (
    <footer className="border-t border-[#e8e8e8] bg-white px-5 py-12 sm:px-10 sm:py-[72px] lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-12">
        <div className="max-w-[340px]">
          <Link href="/" className="inline-block text-pine" aria-label="wrunn home">
            <Wordmark className="h-7 w-auto" />
          </Link>
          <p className="font-serif mt-7 text-[22px] leading-[1.3] tracking-tight text-[#0a0a0a] sm:text-[24px]">
            Real-world activations, built to measure
          </p>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#8a8f94]">
            Get involved
          </p>
          <div className="mt-5 flex flex-col items-start gap-4 text-[16px] text-[#0a0a0a]">
            <Link href="/coffee">Try the coffee demo</Link>
            <button type="button" onClick={onBook} className="text-left">
              For brands
            </button>
            <a href="mailto:hello@wrunn.com">hello@wrunn.com</a>
          </div>
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#8a8f94]">
            Legal
          </p>
          <div className="mt-5 flex flex-col items-start gap-4 text-[16px] text-[#0a0a0a]">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-[#e8e8e8] pt-7 text-[13px] text-[#5f6368] sm:mt-16">
        © 2026 wrunn. All rights reserved.
      </div>
    </footer>
  );
}
