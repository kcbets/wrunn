export const AUDIENCE_SIZES = ["Under 500", "500 – 5,000", "5,000+"] as const;

export type AudienceSize = (typeof AUDIENCE_SIZES)[number];

export type ContactPayload = {
  email: string;
  brand: string;
  unlock: string;
  audienceSize: AudienceSize;
  website?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactPayload(input: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }

  const body = input as Record<string, unknown>;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const brand = typeof body.brand === "string" ? body.brand.trim() : "";
  const unlock = typeof body.unlock === "string" ? body.unlock.trim() : "";
  const audienceSize =
    typeof body.audienceSize === "string" ? body.audienceSize.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website) {
    return { ok: false, error: "Unable to send this request." };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, error: "Please enter a valid work email." };
  }

  if (brand.length < 2 || brand.length > 80) {
    return { ok: false, error: "Please enter your brand or event name." };
  }

  if (unlock.length < 2 || unlock.length > 160) {
    return { ok: false, error: "Please tell us what the pass should unlock." };
  }

  if (!AUDIENCE_SIZES.includes(audienceSize as AudienceSize)) {
    return { ok: false, error: "Please choose an audience size." };
  }

  return {
    ok: true,
    data: {
      email,
      brand,
      unlock,
      audienceSize: audienceSize as AudienceSize,
    },
  };
}
