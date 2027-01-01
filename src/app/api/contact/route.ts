import { parseContactPayload, type ContactPayload } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function allowRequest(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

async function deliverLead(payload: ContactPayload) {
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  const summary =
    payload.intent === "booking"
      ? [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Business: ${payload.business}`,
        ].join("\n")
      : payload.intent === "guide"
        ? [
            `Company: ${payload.company}`,
            `Email: ${payload.email}`,
            `Audience: ${payload.audienceSize}`,
            "Request: Wallet Pass 101 guide",
          ].join("\n")
        : payload.intent === "partnership"
          ? [
              `Business: ${payload.business}`,
              `Name: ${payload.name}`,
              `LinkedIn: ${payload.linkedin}`,
              `Offer: ${payload.offer || "Not provided"}`,
            ].join("\n")
          : [
              `Email: ${payload.email}`,
              `Brand: ${payload.brand}`,
              `Unlock: ${payload.unlock}`,
              `Audience: ${payload.audienceSize}`,
            ].join("\n");
  const subject =
    payload.intent === "booking"
      ? `wrunn meeting request: ${payload.business}`
      : payload.intent === "guide"
        ? `wrunn Wallet Pass 101 request: ${payload.company}`
        : payload.intent === "partnership"
          ? `wrunn partnership inquiry: ${payload.business}`
          : `wrunn custom pass: ${payload.brand}`;
  const replyTo = "email" in payload ? payload.email : undefined;

  let delivered = false;

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Webhook delivery failed");
    }
    delivered = true;
  }

  if (resendKey && to && from) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text: summary,
      }),
    });
    if (!response.ok) {
      throw new Error("Email delivery failed");
    }
    delivered = true;
  }

  return delivered;
}

export async function POST(request: Request) {
  if (!allowRequest(clientIp(request))) {
    return Response.json(
      { error: "Please wait a few minutes before sending another request." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please complete the form and try again." }, { status: 400 });
  }

  const parsed = parseContactPayload(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const delivered = await deliverLead(parsed.data);
    if (!delivered) {
      console.info("[contact] accepted without email or webhook delivery", parsed.data);
    }
    return Response.json({ ok: true, delivered });
  } catch {
    return Response.json(
      { error: "We could not send this just now. Please try again shortly." },
      { status: 502 },
    );
  }
}
