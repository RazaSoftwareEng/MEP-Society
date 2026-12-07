"use client";

import { useState } from "react";
import { site } from "@/lib/data";
import { openWhatsApp, sendEmailCopy, whatsappUrl } from "@/lib/whatsapp";

/**
 * Footer newsletter signup: opens WhatsApp with the email pre-filled for the society's
 * number, and also emails a copy to info@mep.org.pk via /api/contact.php where PHP runs.
 */
export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="text-sm font-medium text-brand-lime">Thank you! Please tap Send in WhatsApp to join the list.</p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (String(data.get("website") ?? "")) {
          setDone(true);
          return;
        }
        const email = String(data.get("email") ?? "").trim();
        openWhatsApp(
          whatsappUrl(
            `*Newsletter Signup – ${site.name}*\n\nPlease add me to the mailing list.\n*Email:* ${email}\n\n_Sent from mep.org.pk_`,
          ),
        );
        sendEmailCopy({ email, website: "", form: "newsletter" });
        setDone(true);
      }}
      className="flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="Your email"
        aria-label="Your email"
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-blue-100/50 focus:outline-none"
      />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="bg-brand-gradient px-5 text-sm font-semibold text-white">Join</button>
    </form>
  );
}
