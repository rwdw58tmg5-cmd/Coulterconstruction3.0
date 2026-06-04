"use client";

import { FormEvent, useState } from "react";
import { contact } from "@/lib/content";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name") ?? ""}`,
      `Email: ${data.get("email") ?? ""}`,
      `Phone: ${data.get("phone") ?? ""}`,
      `Project Address: ${data.get("address") ?? ""}`,
      `Project Type: ${data.get("projectType") ?? ""}`,
      "",
      "Project Details:",
      `${data.get("description") ?? ""}`
    ].join("\n");

    setSubmitted(true);
    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(
      "Quote request for Coulter Construction"
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {submitted && (
        <p className="rounded-[8px] bg-[#e9efe3] px-4 py-3 text-sm font-semibold text-[#24311d]">
          Your email app should open with the quote request. If it does not, email Caleb directly at{" "}
          <a className="underline" href={contact.emailHref}>{contact.email}</a>.
        </p>
      )}
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <label className="grid gap-2 text-sm font-bold text-black/75">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="min-h-12 rounded-[6px] border border-black/10 bg-white px-4 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-black/75">
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="min-h-12 rounded-[6px] border border-black/10 bg-white px-4 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
          />
        </label>
      </div>
      <div className={compact ? "grid gap-4" : "grid gap-4 md:grid-cols-2"}>
        <label className="grid gap-2 text-sm font-bold text-black/75">
          Phone
          <input
            required
            name="phone"
            autoComplete="tel"
            className="min-h-12 rounded-[6px] border border-black/10 bg-white px-4 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-black/75">
          Project Address
          <input
            name="address"
            autoComplete="street-address"
            className="min-h-12 rounded-[6px] border border-black/10 bg-white px-4 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-black/75">
        Project Type
        <select
          required
          name="projectType"
          className="min-h-12 rounded-[6px] border border-black/10 bg-white px-4 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
        >
          <option value="">Select a service</option>
          <option>New build</option>
          <option>Renovation</option>
          <option>Deck or outdoor living</option>
          <option>Insurance repair</option>
          <option>Bathroom or laundry</option>
          <option>Maintenance or alteration</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold text-black/75">
        Project Details
        <textarea
          required
          name="description"
          rows={compact ? 4 : 6}
          className="rounded-[6px] border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[var(--bronze)] focus:ring-4 focus:ring-[rgba(166,119,68,0.15)]"
        />
      </label>
      <button className="btn btn-dark w-full sm:w-auto" type="submit">
        Submit Quote Request
      </button>
    </form>
  );
}
