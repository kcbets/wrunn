export const ACTIVATION_TYPES = [
  "Coffee / hospitality",
  "CPG sampling",
  "Festival / live event",
  "Retail / pop-up",
  "Agency / multi-brand",
  "Other",
] as const;

export type ActivationType = (typeof ACTIVATION_TYPES)[number];

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  activationType: ActivationType;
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
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const activationType =
    typeof body.activationType === "string" ? body.activationType.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website) {
    return { ok: false, error: "Unable to send this request." };
  }

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Please enter your name." };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, error: "Please enter a valid work email." };
  }

  if (company.length < 2 || company.length > 80) {
    return { ok: false, error: "Please enter your company or agency." };
  }

  if (!ACTIVATION_TYPES.includes(activationType as ActivationType)) {
    return { ok: false, error: "Please choose an activation type." };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      company,
      activationType: activationType as ActivationType,
    },
  };
}
