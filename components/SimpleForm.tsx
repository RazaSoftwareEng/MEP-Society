"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  full?: boolean;
  required?: boolean;
};

/**
 * Posts the form to /api/contact.php (a PHP mailer deployed with the static site),
 * which emails it to info@mep.org.pk.
 */
export default function SimpleForm({
  fields,
  submitLabel,
  form,
}: {
  fields: Field[];
  submitLabel: string;
  form: "contact" | "membership";
}) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-green-50 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-brand-green" />
        <p className="mt-4 text-lg font-semibold text-navy-900">Thank you!</p>
        <p className="text-sm text-slate-500">We have received your submission and will be in touch soon.</p>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none";

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSending(true);
        setError("");
        try {
          const data = Object.fromEntries(new FormData(e.currentTarget));
          const res = await fetch("/api/contact.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, form }),
          });
          const json = await res.json().catch(() => ({}));
          if (res.ok && json.success) setSent(true);
          else setError(json.error || "Something went wrong. Please try again.");
        } catch {
          setError("Could not send. Please check your connection and try again.");
        } finally {
          setSending(false);
        }
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      {fields.map((f) => (
        <label key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
          <span className="mb-1.5 block text-sm font-medium text-navy-900">
            {f.label} {f.required !== false && <span className="text-brand-green">*</span>}
          </span>
          {f.type === "textarea" ? (
            <textarea name={f.name} rows={5} required={f.required !== false} className={input} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required !== false} className={input} defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required !== false} className={input} />
          )}
        </label>
      ))}
      {/* Honeypot for spam bots: hidden from real visitors */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          {error}
        </p>
      )}
      <button
        disabled={sending}
        className="rounded-full bg-brand-gradient px-8 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110 disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
      >
        {sending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
