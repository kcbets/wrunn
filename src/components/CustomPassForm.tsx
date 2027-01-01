"use client";

import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { AUDIENCE_SIZES, type AudienceSize } from "@/lib/contact";

export function CustomPassForm() {
  const pathname = usePathname();
  const [audience, setAudience] = useState<AudienceSize>("500 – 5,000");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          brand: data.get("brand"),
          unlock: data.get("unlock"),
          audienceSize: audience,
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("Custom Pass Request Submitted", { page: pathname || "/" });
      form.reset();
      setAudience("500 – 5,000");
      setStatus("success");
      setMessage("Thanks — we'll be in touch with your custom pass.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="custom" className="border-t border-hairline px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[600px]">
        <h2 className="font-serif text-center text-[42px] leading-[1.04] tracking-tight sm:text-[58px]">
          Want one for your brand?
        </h2>
        <p className="mx-auto mt-5 max-w-[500px] text-center text-[18px] leading-[1.55] text-muted">
          Drop your details and we&apos;ll build a custom Apple Wallet pass for your next activation, store, or event.
        </p>
        <form onSubmit={onSubmit} className="mt-12 flex flex-col gap-5">
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="block text-[14px] font-medium">
            Work email
            <input
              required
              type="email"
              name="email"
              placeholder="you@brand.com"
              autoComplete="email"
              className="mt-2 h-[54px] w-full rounded-xl border border-hairline bg-card px-4 text-base outline-none focus:border-pine"
            />
          </label>
          <label className="block text-[14px] font-medium">
            Brand or event name
            <input
              required
              name="brand"
              placeholder="e.g. Ninth Cup Coffee"
              className="mt-2 h-[54px] w-full rounded-xl border border-hairline bg-card px-4 text-base outline-none focus:border-pine"
            />
          </label>
          <label className="block text-[14px] font-medium">
            What should the pass unlock?
            <input
              required
              name="unlock"
              placeholder="Free drink, product drop, VIP access, or loyalty reward"
              className="mt-2 h-[54px] w-full rounded-xl border border-hairline bg-card px-4 text-base outline-none focus:border-pine"
            />
          </label>
          <fieldset>
            <legend className="text-[14px] font-medium">Audience size</legend>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {AUDIENCE_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setAudience(size)}
                  className={`h-[50px] rounded-xl border text-[15px] font-medium ${
                    audience === size
                      ? "border-pine bg-pine text-chalk"
                      : "border-hairline bg-card text-ink"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 h-[58px] rounded-xl bg-pine text-[16px] font-medium text-chalk disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Build my custom pass"}
          </button>
          {message ? (
            <p className="text-center text-[15px] text-pine" role="status">
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
