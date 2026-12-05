"use client";

import { useState } from "react";

/** Footer newsletter signup: emails the address to info@mep.org.pk via /api/contact.php. */
export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  if (state === "done") {
    return <p className="text-sm font-medium text-brand-lime">Thank you! You&apos;re on the list.</p>;
  }

  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setState("sending");
          try {
            const data = Object.fromEntries(new FormData(e.currentTarget));
            const res = await fetch("/api/contact.php", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...data, form: "newsletter" }),
            });
            const json = await res.json().catch(() => ({}));
            setState(res.ok && json.success ? "done" : "error");
          } catch {
            setState("error");
          }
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
        <button disabled={state === "sending"} className="bg-brand-gradient px-5 text-sm font-semibold text-white disabled:opacity-60">
          {state === "sending" ? "…" : "Join"}
        </button>
      </form>
      {state === "error" && <p className="mt-2 text-xs text-red-300">Could not subscribe. Please try again.</p>}
    </>
  );
}
