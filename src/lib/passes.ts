export type PassVertical = "coffee" | "cpg" | "festival";

export type PassField = {
  label: string;
  value: string;
};

export type PassTheme = {
  id: string;
  brand: string;
  kind: string;
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  header: PassField;
  primary: PassField;
  secondary: PassField[];
  auxiliary: PassField[];
  barcode: string;
  serial: string;
  punches?: { filled: number; total: number };
};

export const dapsPass: PassTheme = {
  id: "daps",
  brand: "Daps",
  kind: "Event pass",
  background: "#121815",
  foreground: "#F5F7F4",
  muted: "rgba(245, 247, 244, 0.62)",
  accent: "#6FD08C",
  header: { label: "GATE", value: "A" },
  primary: { label: "ACCESS", value: "All weekend" },
  secondary: [
    { label: "GUEST", value: "On site" },
    { label: "DROP", value: "Live" },
  ],
  auxiliary: [
    { label: "VENUE", value: "Main field" },
    { label: "STATUS", value: "Active" },
  ],
  barcode: "DAPS-WKND-2041",
  serial: "WRN-DAPS-2041",
};

export const ninthCupPass: PassTheme = {
  id: "ninth-cup",
  brand: "Ninth Cup",
  kind: "Coffee card",
  background: "#F7F1E8",
  foreground: "#0F3D2E",
  muted: "rgba(15, 61, 46, 0.58)",
  accent: "#0F3D2E",
  header: { label: "CARD", value: "08" },
  primary: { label: "PUNCHES", value: "3 of 8" },
  secondary: [
    { label: "REWARD", value: "9th cup" },
    { label: "SHOP", value: "Ninth Cup" },
  ],
  auxiliary: [{ label: "MEMBER", value: "Walk-in" }],
  barcode: "NINTH-CUP-0803",
  serial: "WRN-CUP-0803",
  punches: { filled: 3, total: 8 },
};

export const solisPass: PassTheme = {
  id: "solis",
  brand: "Solis Citrus",
  kind: "Brand concept",
  background: "#F4C14A",
  foreground: "#1A1408",
  muted: "rgba(26, 20, 8, 0.62)",
  accent: "#1A1408",
  header: { label: "DROP", value: "01" },
  primary: { label: "SAMPLE", value: "Citrus can" },
  secondary: [
    { label: "OFFER", value: "Store unlock" },
    { label: "FIND", value: "Nearby" },
  ],
  auxiliary: [{ label: "BATCH", value: "Summer" }],
  barcode: "SOLIS-DROP-0019",
  serial: "WRN-SOLIS-0019",
};

export const mesaPass: PassTheme = {
  id: "mesa",
  brand: "Mesa Sound ’27",
  kind: "Brand concept",
  background: "#0F3D2E",
  foreground: "#F5F7F4",
  muted: "rgba(245, 247, 244, 0.64)",
  accent: "#6FD08C",
  header: { label: "TIER", value: "VIP" },
  primary: { label: "WEEKEND", value: "Sponsor pass" },
  secondary: [
    { label: "LOUNGE", value: "Open" },
    { label: "SET", value: "21:40" },
  ],
  auxiliary: [{ label: "GATE", value: "North" }],
  barcode: "MESA-VIP-2701",
  serial: "WRN-MESA-2701",
};

export const atelierPass: PassTheme = {
  id: "atelier",
  brand: "Atelier North",
  kind: "Brand concept",
  background: "#FFFFFF",
  foreground: "#0A261D",
  muted: "rgba(10, 38, 29, 0.55)",
  accent: "#0F3D2E",
  header: { label: "POP-UP", value: "03" },
  primary: { label: "VISIT", value: "In store" },
  secondary: [
    { label: "HOLD", value: "Look 12" },
    { label: "CITY", value: "Open" },
  ],
  auxiliary: [{ label: "HOST", value: "Floor" }],
  barcode: "ATELIER-POP-0312",
  serial: "WRN-ATL-0312",
};

export const cpgPass: PassTheme = {
  id: "cpg",
  brand: "Tidewater",
  kind: "Sampling pass",
  background: "#E8F3F1",
  foreground: "#0F3D2E",
  muted: "rgba(15, 61, 46, 0.58)",
  accent: "#0F3D2E",
  header: { label: "CAN", value: "04" },
  primary: { label: "SAMPLE", value: "Seltzer" },
  secondary: [
    { label: "COUPON", value: "Ready" },
    { label: "STORE", value: "Locator" },
  ],
  auxiliary: [{ label: "EVENT", value: "On site" }],
  barcode: "TIDE-SAMP-0411",
  serial: "WRN-TIDE-0411",
};

export const festivalPass: PassTheme = {
  id: "festival",
  brand: "Mesa Sound ’27",
  kind: "Sponsor pass",
  background: "#0A261D",
  foreground: "#F5F7F4",
  muted: "rgba(245, 247, 244, 0.62)",
  accent: "#6FD08C",
  header: { label: "TIER", value: "GA+" },
  primary: { label: "WEEKEND", value: "All access" },
  secondary: [
    { label: "WATER", value: "Open" },
    { label: "MERCH", value: "Drop" },
  ],
  auxiliary: [
    { label: "LOUNGE", value: "Sponsor" },
    { label: "GATE", value: "North" },
  ],
  barcode: "MESA-GA-2708",
  serial: "WRN-MESA-2708",
};

export function coffeePassWithPunches(filled: number): PassTheme {
  const clamped = Math.max(0, Math.min(8, filled));
  return {
    ...ninthCupPass,
    primary: {
      label: "PUNCHES",
      value: clamped >= 8 ? "Reward ready" : `${clamped} of 8`,
    },
    punches: { filled: clamped, total: 8 },
    header: { label: "CARD", value: String(clamped).padStart(2, "0") },
  };
}
