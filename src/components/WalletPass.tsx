import QRCode from "qrcode";
import type { PassTheme } from "@/lib/passes";

type WalletPassProps = {
  pass: PassTheme;
  className?: string;
};

function PassQr({ value }: { value: string }) {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const cells = Array.from(qr.modules.data);

  return (
    <div className="rounded-md bg-white px-3 py-2.5">
      <div
        className="mx-auto grid w-[118px] gap-px"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {cells.map((on, index) => (
          <span
            key={index}
            className="aspect-square"
            style={{ background: on ? "#0A261D" : "transparent" }}
          />
        ))}
      </div>
    </div>
  );
}

export function WalletPass({ pass, className = "" }: WalletPassProps) {
  const punchTotal = pass.punches?.total ?? 0;
  const punchFilled = pass.punches?.filled ?? 0;

  return (
    <article
      className={`relative isolate w-full max-w-[320px] overflow-hidden rounded-[22px] shadow-[0_24px_60px_rgba(10,38,29,0.18)] ${className}`}
      style={{ background: pass.background, color: pass.foreground }}
    >
      <div className="pass-shine pointer-events-none absolute inset-0" />
      <div className="relative px-4 pb-4 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className="text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{ color: pass.muted }}
            >
              {pass.kind}
            </p>
            <p className="mt-1 text-[17px] font-semibold tracking-tight">
              {pass.brand}
            </p>
          </div>
          <div className="text-right">
            <p
              className="text-[10px] font-medium uppercase tracking-[0.16em]"
              style={{ color: pass.muted }}
            >
              {pass.header.label}
            </p>
            <p className="mt-1 font-mono text-[15px] font-medium">
              {pass.header.value}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p
            className="text-[10px] font-medium uppercase tracking-[0.16em]"
            style={{ color: pass.muted }}
          >
            {pass.primary.label}
          </p>
          <p className="mt-1 text-[28px] font-semibold leading-none tracking-tight">
            {pass.primary.value}
          </p>
        </div>

        {punchTotal > 0 ? (
          <div className="mt-5 flex gap-1.5" aria-label={`${punchFilled} of ${punchTotal} punches`}>
            {Array.from({ length: punchTotal }, (_, index) => {
              const filled = index < punchFilled;
              return (
                <span
                  key={index}
                  className="h-6 w-6 rounded-full border"
                  style={{
                    borderColor: filled ? pass.accent : pass.muted,
                    background: filled ? pass.accent : "transparent",
                  }}
                />
              );
            })}
          </div>
        ) : null}

        <div className="mt-5 grid grid-cols-2 gap-3">
          {pass.secondary.map((field) => (
            <div key={field.label}>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.16em]"
                style={{ color: pass.muted }}
              >
                {field.label}
              </p>
              <p className="mt-1 text-[14px] font-medium">{field.value}</p>
            </div>
          ))}
        </div>

        {pass.auxiliary.length > 0 ? (
          <div className="mt-4 flex gap-5">
            {pass.auxiliary.map((field) => (
              <div key={field.label}>
                <p
                  className="text-[10px] font-medium uppercase tracking-[0.16em]"
                  style={{ color: pass.muted }}
                >
                  {field.label}
                </p>
                <p className="mt-1 text-[13px] font-medium">{field.value}</p>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-5">
          <PassQr value={pass.barcode} />
          <p
            className="mt-2 text-center font-mono text-[10px] tracking-[0.14em]"
            style={{ color: pass.muted }}
          >
            {pass.serial}
          </p>
        </div>
      </div>
    </article>
  );
}
