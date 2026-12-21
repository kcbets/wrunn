import QRCode from "qrcode";

type QrMarkProps = {
  value: string;
  label?: string;
};

export async function QrMark({ value, label = "Scan with iPhone Camera" }: QrMarkProps) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 1,
    width: 168,
    color: {
      dark: "#0F3D2E",
      light: "#FFFFFF",
    },
  });

  return (
    <figure className="inline-flex flex-col items-center gap-2">
      <div
        className="rounded-2xl border border-hairline bg-white p-3 shadow-[0_10px_30px_rgba(10,38,29,0.06)]"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <figcaption className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </figcaption>
    </figure>
  );
}
