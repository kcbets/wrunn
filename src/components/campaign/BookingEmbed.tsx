"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { bookingProvider, calendlyEmbedUrl } from "@/lib/campaign";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
    Cal?: ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, unknown> };
  }
}

function parseEmbedHeight(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function BookingEmbed({ url }: { url: string }) {
  const router = useRouter();
  const hostRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(720);
  const [shouldLoad, setShouldLoad] = useState(false);
  const provider = bookingProvider(url);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "480px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (provider !== "calendly" || !shouldLoad) return;
    const parent = hostRef.current;
    if (!parent) return;

    const embedUrl = calendlyEmbedUrl(url);
    let redirected = false;

    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string; payload?: { height?: number | string } };
      if (data?.event === "calendly.page_height") {
        const nextHeight = parseEmbedHeight(data.payload?.height);
        if (nextHeight) setHeight(Math.max(640, Math.ceil(nextHeight)));
      }
      if (data?.event === "calendly.event_scheduled" && !redirected) {
        redirected = true;
        router.push("/booked");
      }
    }

    window.addEventListener("message", onMessage);

    if (!document.querySelector("link[data-wrunn-calendly]")) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://assets.calendly.com/assets/external/widget.css";
      stylesheet.dataset.wrunnCalendly = "true";
      document.head.appendChild(stylesheet);
    }

    function mount() {
      if (!parent || !window.Calendly) return;
      parent.innerHTML = "";
      window.Calendly.initInlineWidget({ url: embedUrl, parentElement: parent });
    }

    const existing = document.querySelector<HTMLScriptElement>("script[data-wrunn-calendly]");
    if (window.Calendly) {
      mount();
    } else if (existing) {
      existing.addEventListener("load", mount);
    } else {
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.dataset.wrunnCalendly = "true";
      script.addEventListener("load", mount);
      document.body.appendChild(script);
    }

    return () => window.removeEventListener("message", onMessage);
  }, [provider, router, shouldLoad, url]);

  useEffect(() => {
    if (provider !== "cal" || !shouldLoad) return;
    const parent = hostRef.current;
    if (!parent) return;

    const calLink = new URL(url).pathname.replace(/^\//, "");
    function mount() {
      if (!window.Cal || !parent) return;
      parent.innerHTML = "";
      window.Cal("inline", {
        elementOrSelector: parent,
        calLink,
        config: { layout: "month_view" },
      });
    }

    if (window.Cal?.loaded) {
      mount();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    script.addEventListener("load", () => {
      window.Cal?.("init", { origin: "https://cal.com" });
      mount();
    });
    document.body.appendChild(script);
  }, [provider, shouldLoad, url]);

  if (provider === "google") {
    return (
      <div className="overflow-hidden rounded-[20px] border border-hairline bg-white">
        <iframe
          src={url}
          title="Book a 15-minute demo"
          loading="lazy"
          className="block h-[1480px] w-full border-0 bg-white sm:h-[1000px]"
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      id="wrunn-booking"
      className="w-full overflow-hidden rounded-[20px] bg-white [&_.calendly-inline-widget]:h-full [&_iframe]:h-full [&_iframe]:w-full"
      style={{ height, minHeight: height }}
    />
  );
}
