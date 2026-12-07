import { site } from "./data";

/** wa.me link to the society's WhatsApp number with a pre-filled message. */
export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Opens WhatsApp with the message. Must be called directly inside the submit/click
 * handler (before any await), otherwise mobile browsers block the new tab.
 */
export function openWhatsApp(url: string) {
  // No "noopener" feature here: with it, window.open always returns null and we
  // could not tell a blocked popup apart from a successful one.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}

/**
 * Also emails a copy via the PHP mailer on mep.org.pk. Fire-and-forget: on hosts
 * without PHP (e.g. Vercel) this simply fails silently — WhatsApp is the main channel.
 */
export function sendEmailCopy(payload: Record<string, unknown>) {
  fetch("/api/contact.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
