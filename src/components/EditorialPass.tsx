import Image from "next/image";
import { PassQr } from "@/components/PassQr";

export type EditorialPassProps = {
  brand: string;
  stampsLabel?: string;
  stampsValue?: string;
  stripSrc: string;
  stripAlt: string;
  pill?: string;
  reward?: boolean;
  punches?: { filled: number; total: number; freeIndex?: number };
  leftField: { label: string; value: string };
  rightField: { label: string; value: string };
  qrValue: string;
  code: string;
  goldQr?: boolean;
  className?: string;
};

export function EditorialPass({
  brand,
  stampsLabel = "STAMPS",
  stampsValue,
  stripSrc,
  stripAlt,
  pill,
  reward = false,
  punches,
  leftField,
  rightField,
  qrValue,
  code,
  goldQr = false,
  className = "",
}: EditorialPassProps) {
  return (
    <article
      className={`overflow-hidden rounded-[18px] bg-[#0A261D] text-[#F5F7F4] shadow-[0_18px_40px_-18px_rgba(10,38,29,0.55)] ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F7F4] text-[11px] font-semibold text-pine">
            {brand.slice(0, 1)}
          </span>
          <span className="text-[15px] font-semibold tracking-tight">{brand}</span>
        </div>
        {stampsValue ? (
          <div className="text-right leading-none">
            <p className="text-[9px] font-semibold tracking-[0.08em] text-white/55">
              {stampsLabel}
            </p>
            <p className="mt-1 text-[15px] font-semibold tabular-nums">{stampsValue}</p>
          </div>
        ) : null}
      </div>

      <div className="relative h-[148px] overflow-hidden">
        <Image
          src={stripSrc}
          alt={stripAlt}
          fill
          unoptimized
          priority
          className="object-cover"
        />
        {pill ? (
          <span
            className={`absolute bottom-3 left-3.5 inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-semibold ${
              reward
                ? "bg-mint text-ink"
                : "bg-[rgba(10,38,29,0.62)] text-[#F5F7F4] shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.18)] backdrop-blur-md"
            }`}
          >
            {pill}
          </span>
        ) : null}
      </div>

      <div className="px-4 pb-4 pt-4">
        {punches ? (
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${punches.total}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: punches.total }, (_, index) => {
              const n = index + 1;
              const on = n <= punches.filled;
              const free = punches.freeIndex === n;
              return (
                <span
                  key={n}
                  className={`flex aspect-square items-center justify-center rounded-full ${
                    on
                      ? free
                        ? "bg-mint text-ink shadow-[0_0_0_3px_rgba(111,208,140,0.28)]"
                        : "bg-mint text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      : "border border-dashed border-white/35 text-[7px] font-bold tracking-[0.06em] text-white/70"
                  }`}
                >
                  {on ? (
                    <svg viewBox="0 0 12 12" className="h-[52%] w-[52%]" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.4 6.3 4.8 8.6 9.6 3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : free ? (
                    "FREE"
                  ) : null}
                </span>
              );
            })}
          </div>
        ) : null}

        <div className="mt-4 flex justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.08em] text-white/50">
              {leftField.label}
            </p>
            <p className="mt-1 text-[14px] font-medium">{leftField.value}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-semibold tracking-[0.08em] text-white/50">
              {rightField.label}
            </p>
            <p className="mt-1 text-[14px] font-medium">{rightField.value}</p>
          </div>
        </div>

        <div
          className={`mx-auto mt-5 w-[150px] rounded-[9px] bg-white px-2.5 pb-2 pt-2.5 text-center ${
            goldQr ? "shadow-[0_0_0_2px_#6FD08C,0_1px_3px_rgba(0,0,0,0.35)]" : "shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
          }`}
        >
          <div className="flex justify-center">
            <PassQr value={qrValue} size={128} />
          </div>
          <p className="mt-1.5 text-[8.5px] font-medium tracking-[0.06em] text-ink">
            {code}
          </p>
        </div>
      </div>
    </article>
  );
}
