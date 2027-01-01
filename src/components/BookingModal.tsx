"use client";

import { FormEvent, useEffect, useState } from "react";
import { pagePath, trackEvent } from "@/lib/analytics";

export function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: "booking",
          name: data.get("name"),
          email: data.get("email"),
          business: data.get("business"),
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setError(payload.error ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("Meeting Booking Submitted", { page: pagePath() });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,12,16,0.55)] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[calc(100dvh-32px)] w-full max-w-[520px] overflow-y-auto rounded-[18px] bg-white p-8 sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[26px] leading-none text-[#3c4043]"
          aria-label="Close"
        >
          ×
        </button>
        {status === "done" ? (
          <div className="py-8 text-center">
            <h2 className="font-serif text-[36px] leading-[1.1] tracking-tight">Thanks.</h2>
            <p className="mt-3 text-[16px] text-[#3c4043]">We&apos;ll be in touch soon.</p>
          </div>
        ) : (
          <>
            <h2 id="booking-title" className="font-serif pr-8 text-[32px] leading-[1.1] tracking-tight sm:text-[36px]">
              Book a meeting.
            </h2>
            <p className="mt-2.5 text-[16px] leading-6 text-[#3c4043]">
              Tell us a little about you and we&apos;ll reach out to find a time.
            </p>
            <form onSubmit={onSubmit} className="mt-6">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="mt-0 block text-[15px] font-medium">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                Business email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                Business name
                <input
                  required
                  name="business"
                  autoComplete="organization"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-8 h-14 w-full rounded-full bg-pine text-[17px] font-semibold text-white disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Request a meeting"}
              </button>
              {error ? <p className="mt-3 text-sm text-[#c62828]">{error}</p> : null}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
