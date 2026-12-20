"use client";

import { FormEvent, useState } from "react";
import { ACTIVATION_TYPES } from "@/lib/contact";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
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
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          activationType: data.get("activationType"),
          website: data.get("website"),
        }),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error ?? "Something went wrong. Please try again.");
        return;
      }

      form.reset();
      setStatus("success");
      setMessage("Thanks. We will follow up to schedule a walkthrough.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        Name
        <input
          required
          name="name"
          autoComplete="name"
          className="h-12 rounded-2xl border border-hairline bg-card px-4 text-base text-ink outline-none focus:border-pine"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Work email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="h-12 rounded-2xl border border-hairline bg-card px-4 text-base text-ink outline-none focus:border-pine"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Company / agency
        <input
          required
          name="company"
          autoComplete="organization"
          className="h-12 rounded-2xl border border-hairline bg-card px-4 text-base text-ink outline-none focus:border-pine"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Activation type
        <select
          required
          name="activationType"
          defaultValue=""
          className="h-12 rounded-2xl border border-hairline bg-card px-4 text-base text-ink outline-none focus:border-pine"
        >
          <option value="" disabled>
            Select one
          </option>
          {ACTIVATION_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-pine px-5 text-sm font-medium text-chalk disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Book a demo"}
      </button>
      {message ? (
        <p
          className={`text-sm leading-6 ${status === "error" ? "text-ink" : "text-muted"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
