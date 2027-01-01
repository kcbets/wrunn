export const AUDIENCE_SIZES = ["Under 500", "500 – 5,000", "5,000+"] as const;

export type AudienceSize = (typeof AUDIENCE_SIZES)[number];

export type ContactPayload =
  | {
      intent: "custom-pass";
      email: string;
      brand: string;
      unlock: string;
      audienceSize: AudienceSize;
      website?: string;
    }
  | {
      intent: "booking";
      name: string;
      email: string;
      business: string;
      website?: string;
    }
  | {
      intent: "guide";
      company: string;
      email: string;
      audienceSize: AudienceSize;
      website?: string;
    }
  | {
      intent: "partnership";
      business: string;
      name: string;
      linkedin: string;
      offer?: string;
      website?: string;
    };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeLinkedIn(value: string) {
  if (value.length < 3 || value.length > 200) return null;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host !== "linkedin.com" && !host.endsWith(".linkedin.com")) return null;
    if (!url.pathname || url.pathname === "/") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseContactPayload(input: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }

  const body = input as Record<string, unknown>;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website) {
    return { ok: false, error: "Unable to send this request." };
  }

  if (body.intent === "partnership") {
    const business = typeof body.business === "string" ? body.business.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const linkedin = normalizeLinkedIn(
      typeof body.linkedin === "string" ? body.linkedin.trim() : "",
    );
    const offer = typeof body.offer === "string" ? body.offer.trim() : "";

    if (business.length < 2 || business.length > 80) {
      return { ok: false, error: "Please enter your business name." };
    }
    if (name.length < 2 || name.length > 80) {
      return { ok: false, error: "Please enter your name." };
    }
    if (!linkedin) {
      return { ok: false, error: "Please enter a LinkedIn profile URL." };
    }
    if (offer.length > 600) {
      return { ok: false, error: "Please keep your note under 600 characters." };
    }

    return {
      ok: true,
      data: {
        intent: "partnership",
        business,
        name,
        linkedin,
        ...(offer ? { offer } : {}),
      },
    };
  }

  if (body.intent === "guide") {
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const audienceSize =
      typeof body.audienceSize === "string" ? body.audienceSize.trim() : "";

    if (company.length < 2 || company.length > 80) {
      return { ok: false, error: "Please enter your company name." };
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 120) {
      return { ok: false, error: "Please enter a valid email." };
    }
    if (!AUDIENCE_SIZES.includes(audienceSize as AudienceSize)) {
      return { ok: false, error: "Please choose how many people could use wallet passes." };
    }

    return {
      ok: true,
      data: {
        intent: "guide",
        company,
        email,
        audienceSize: audienceSize as AudienceSize,
      },
    };
  }

  if (body.intent === "booking") {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const business = typeof body.business === "string" ? body.business.trim() : "";

    if (name.length < 2 || name.length > 80) {
      return { ok: false, error: "Please enter your name." };
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 120) {
      return { ok: false, error: "Please enter a valid business email." };
    }
    if (business.length < 2 || business.length > 80) {
      return { ok: false, error: "Please enter your business name." };
    }

    return {
      ok: true,
      data: { intent: "booking", name, email, business },
    };
  }

  const brand = typeof body.brand === "string" ? body.brand.trim() : "";
  const unlock = typeof body.unlock === "string" ? body.unlock.trim() : "";
  const audienceSize =
    typeof body.audienceSize === "string" ? body.audienceSize.trim() : "";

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
      intent: "custom-pass",
      email,
      brand,
      unlock,
      audienceSize: audienceSize as AudienceSize,
    },
  };
}
