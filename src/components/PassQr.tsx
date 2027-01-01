import QRCode from "qrcode";

export function PassQr({
  value,
  size = 128,
}: {
  value: string;
  size?: number;
}) {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const cells = Array.from(qr.modules.data);
  const dim = qr.modules.size;

  return (
    <div
      className="grid gap-px bg-white"
      style={{
        width: size,
        height: size,
        gridTemplateColumns: `repeat(${dim}, minmax(0, 1fr))`,
      }}
      aria-hidden="true"
    >
      {cells.map((on, index) => (
        <span
          key={index}
          style={{ background: on ? "#0A261D" : "transparent" }}
        />
      ))}
    </div>
  );
}
