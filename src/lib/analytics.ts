import { track } from "@vercel/analytics";

type EventValue = string | number | boolean | null;

export function trackEvent(
  name: string,
  properties?: Record<string, EventValue>,
) {
  track(name, properties);
}

export function pagePath() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}
