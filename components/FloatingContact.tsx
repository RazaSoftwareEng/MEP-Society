import { Phone } from "lucide-react";
import { site } from "@/lib/data";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4M12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 12 2.2a9.8 9.8 0 0 1 9.8 9.8c0 5.4-4.4 9.8-9.8 9.8m8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4" />
  </svg>
);

/** Fixed call (bottom-left) and WhatsApp (bottom-right) buttons shown on every page. */
export default function FloatingContact() {
  return (
    <>
      <a
        href={site.phoneHref}
        aria-label={`Call MEP Society at ${site.phone}`}
        className="group fixed bottom-5 left-5 z-50 flex items-center gap-2"
      >
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient text-white shadow-xl shadow-blue-900/30 transition group-hover:scale-110">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-blue opacity-30" />
          <Phone className="relative h-6 w-6" />
        </span>
        <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-lg md:group-hover:inline">
          {site.phone}
        </span>
      </a>

      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MEP Society on WhatsApp"
        className="group fixed right-5 bottom-5 z-50 flex flex-row-reverse items-center gap-2"
      >
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/30 transition group-hover:scale-110">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
          <span className="relative">
            <WhatsAppIcon />
          </span>
        </span>
        <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-lg md:group-hover:inline">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}
