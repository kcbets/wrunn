"use client";

import { FormEvent, useEffect, useState } from "react";
import { pagePath, trackEvent } from "@/lib/analytics";

export function PartnershipModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function close() {
    setStatus("idle");
    setError("");
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setStatus("idle");
      setError("");
      onClose();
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
          intent: "partnership",
          business: data.get("business"),
          name: data.get("name"),
          linkedin: data.get("linkedin"),
          offer: data.get("offer"),
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setError(payload.error ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("Partnership Form Submitted", { page: pagePath() });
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
      aria-labelledby="partnership-title"
      onClick={close}
    >
      <div
        className="relative max-h-[calc(100dvh-32px)] w-full max-w-[520px] overflow-y-auto rounded-[18px] bg-white p-8 sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[26px] leading-none text-[#3c4043]"
          aria-label="Close"
        >
          ×
        </button>
        {status === "done" ? (
          <div className="py-8 text-center">
            <h2 className="font-serif text-[36px] leading-[1.1] tracking-tight">Thanks.</h2>
            <p className="mt-3 text-[16px] text-[#3c4043]">We will be in touch about the partnership.</p>
          </div>
        ) : (
          <>
            <h2
              id="partnership-title"
              className="font-serif pr-8 text-[32px] leading-[1.1] tracking-tight sm:text-[36px]"
            >
              We would love to hear more.
            </h2>
            <form onSubmit={onSubmit} className="mt-6">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="mt-0 block text-[15px] font-medium">
                Business name
                <input
                  required
                  name="business"
                  autoComplete="organization"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                LinkedIn profile
                <input
                  required
                  type="text"
                  inputMode="url"
                  name="linkedin"
                  autoComplete="url"
                  placeholder="https://www.linkedin.com/in/your-name"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none placeholder:text-[#9aa0a6] focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                What do you think you can offer?
                <textarea
                  name="offer"
                  rows={4}
                  placeholder="CPG brand specialist with industry connections"
                  className="mt-2 w-full resize-y rounded-[10px] border border-[#d5d8db] px-3.5 py-3 text-base outline-none placeholder:text-[#9aa0a6] focus:border-[#0a0a0a]"
                />
              </label>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-8 h-14 w-full rounded-full bg-pine text-[17px] font-semibold text-white disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Send"}
              </button>
              {error ? <p className="mt-3 text-sm text-[#c62828]">{error}</p> : null}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
