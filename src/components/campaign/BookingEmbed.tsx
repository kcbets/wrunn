"use client";

import { useEffect, useRef, useState } from "react";
import { bookingProvider } from "@/lib/campaign";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
    Cal?: ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, unknown> };
  }
}

export function BookingEmbed({ url }: { url: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(760);
  const provider = bookingProvider(url);

  useEffect(() => {
    if (provider !== "calendly") return;
    const parent = hostRef.current;
    if (!parent) return;

    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string; payload?: { height?: number } };
      if (data?.event === "calendly.page_height" && typeof data.payload?.height === "number") {
        setHeight(Math.max(680, Math.ceil(data.payload.height)));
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

    const existing = document.querySelector<HTMLScriptElement>("script[data-wrunn-calendly]");
    function mount() {
      if (!parent || !window.Calendly) return;
      parent.innerHTML = "";
      window.Calendly.initInlineWidget({ url, parentElement: parent });
    }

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
  }, [provider, url]);

  useEffect(() => {
    if (provider !== "cal") return;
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
  }, [provider, url]);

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
      className="w-full overflow-hidden rounded-[20px] bg-white"
      style={{ minHeight: height }}
    />
  );
}
