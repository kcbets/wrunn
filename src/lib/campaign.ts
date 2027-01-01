const PIXEL_ID_PATTERN = /^\d{5,20}$/;

export const DEFAULT_BOOKING_URL = "https://calendly.com/wrunn/wrunn-demo";

export function getMetaPixelId() {
  const value = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return PIXEL_ID_PATTERN.test(value) ? value : "";
}

function normalizeBookingUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    const allowed =
      host === "calendly.com" ||
      host.endsWith(".calendly.com") ||
      host === "cal.com" ||
      host.endsWith(".cal.com") ||
      host === "calendar.google.com" ||
      host === "calendar.app.google";
    return allowed ? url.toString() : "";
  } catch {
    return "";
  }
}

export function getBookingUrl() {
  const override = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ?? "";
  if (override) return normalizeBookingUrl(override);
  return normalizeBookingUrl(DEFAULT_BOOKING_URL);
}

export function bookingProvider(url: string) {
  const host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  if (host === "calendly.com" || host.endsWith(".calendly.com")) return "calendly" as const;
  if (host === "cal.com" || host.endsWith(".cal.com")) return "cal" as const;
  return "google" as const;
}

export function calendlyEmbedUrl(url: string) {
  const embed = new URL(url);
  embed.searchParams.set("hide_gdpr_banner", "1");
  embed.searchParams.set("primary_color", "0f3d2e");
  return embed.toString();
}
