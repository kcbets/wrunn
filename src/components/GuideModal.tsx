"use client";

import { FormEvent, useEffect, useState } from "react";
import { pagePath, trackEvent } from "@/lib/analytics";
import { AUDIENCE_SIZES, type AudienceSize } from "@/lib/contact";

export function GuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [audience, setAudience] = useState<AudienceSize>("500 – 5,000");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function close() {
    setAudience("500 – 5,000");
    setStatus("idle");
    setError("");
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setAudience("500 – 5,000");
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
          intent: "guide",
          company: data.get("company"),
          email: data.get("email"),
          audienceSize: audience,
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setError(payload.error ?? "Something went wrong. Please try again.");
        return;
      }
      trackEvent("Wallet Pass 101 Guide Requested", { page: pagePath() });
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
      aria-labelledby="guide-title"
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
            <p className="mt-3 text-[16px] text-[#3c4043]">
              We&apos;ll send the Wallet Pass 101 guide to your team.
            </p>
          </div>
        ) : (
          <>
            <h2 id="guide-title" className="font-serif pr-8 text-[32px] leading-[1.1] tracking-tight sm:text-[36px]">
              Wallet Pass 101
            </h2>
            <p className="mt-2.5 text-[16px] leading-6 text-[#3c4043]">
              We have a Wallet Pass 101 guide we can send over for your team.
            </p>
            <form onSubmit={onSubmit} className="mt-6">
              <div className="hidden" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="mt-0 block text-[15px] font-medium">
                Company name
                <input
                  required
                  name="company"
                  autoComplete="organization"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <label className="mt-4 block text-[15px] font-medium">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="mt-2 h-12 w-full rounded-[10px] border border-[#d5d8db] px-3.5 text-base outline-none focus:border-[#0a0a0a]"
                />
              </label>
              <fieldset className="mt-4">
                <legend className="text-[15px] font-medium">
                  How many people could use wallet passes at your brand?
                </legend>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {AUDIENCE_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setAudience(size)}
                      className={`min-h-12 rounded-[10px] border px-2 text-[14px] font-medium ${
                        audience === size
                          ? "border-pine bg-pine text-white"
                          : "border-[#d5d8db] bg-white text-[#0a0a0a]"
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
                className="mt-8 h-14 w-full rounded-full bg-pine text-[17px] font-semibold text-white disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Send me the guide"}
              </button>
              {error ? <p className="mt-3 text-sm text-[#c62828]">{error}</p> : null}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
