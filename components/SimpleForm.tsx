"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { site } from "@/lib/data";
import { openWhatsApp, sendEmailCopy, whatsappUrl } from "@/lib/whatsapp";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  full?: boolean;
  required?: boolean;
};

const titles = {
  contact: "New Contact Message",
  membership: "New Membership Application",
};

/**
 * On submit, opens WhatsApp with all the details pre-filled for the society's number
 * (works on any host, including Vercel). A copy is also emailed to info@mep.org.pk
 * through /api/contact.php where PHP is available (mep.org.pk).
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
  const [waLink, setWaLink] = useState("");

  if (waLink) {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-green-50 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-brand-green" />
        <p className="mt-4 text-lg font-semibold text-navy-900">Almost done!</p>
        <p className="mt-1 max-w-sm text-sm text-slate-600">
          WhatsApp has opened with your details. Please tap <strong>Send</strong> in WhatsApp so our team receives
          them.
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110"
        >
          <MessageCircle className="h-4 w-4" /> Open WhatsApp again
        </a>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const value = (k: string) => String(data.get(k) ?? "").trim();

        // Honeypot filled in = bot: pretend success, send nothing.
        if (value("website")) {
          setWaLink(whatsappUrl(""));
          return;
        }

        const lines = fields
          .filter((f) => value(f.name))
          .map((f) => (f.type === "textarea" ? `*${f.label}:*\n${value(f.name)}` : `*${f.label}:* ${value(f.name)}`));
        const text = [`*${titles[form]} – ${site.name}*`, "", ...lines, "", "_Sent from mep.org.pk_"].join("\n");
        const url = whatsappUrl(text);

        // Open WhatsApp first (still inside the user's tap, so it isn't blocked).
        openWhatsApp(url);
        sendEmailCopy({ ...Object.fromEntries(data), form });
        setWaLink(url);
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
      <p className="flex items-center gap-2 text-xs text-slate-500 sm:col-span-2">
        <MessageCircle className="h-4 w-4 text-[#25D366]" /> Your details will open in WhatsApp — just tap Send.
      </p>
      <button className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110 sm:col-span-2 sm:justify-self-start">
        <MessageCircle className="h-4 w-4" /> {submitLabel}
      </button>
    </form>
  );
}
