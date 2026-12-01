"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

const icons = {
  whatsapp:
    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4M12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 12 2.2a9.8 9.8 0 0 1 9.8 9.8c0 5.4-4.4 9.8-9.8 9.8m8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4",
  linkedin:
    "M6.9 8.9H3.6V20h3.3zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M20.4 13.7c0-3-.6-5.1-4-5.1-1.6 0-2.7.9-3.2 1.7V8.9H10V20h3.3v-5.5c0-1.4.3-2.8 2-2.8s1.8 1.6 1.8 2.9V20h3.3z",
  facebook:
    "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8.4v3.3h2.5v8.5H14v-8.5h2.5l.4-3.3z",
  x: "M17.8 3h3.1l-6.8 7.7 8 10.6h-6.2l-4.9-6.4L5.4 21.3H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.4h1.7L7.4 4.8H5.6z",
};

export default function ShareButtons({ url, title, compact = false }: { url: string; title: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links = [
    { name: "WhatsApp", icon: icons.whatsapp, href: `https://wa.me/?text=${t}%20${u}`, hover: "hover:bg-[#25D366]" },
    { name: "LinkedIn", icon: icons.linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, hover: "hover:bg-[#0A66C2]" },
    { name: "Facebook", icon: icons.facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, hover: "hover:bg-[#1877F2]" },
    { name: "X", icon: icons.x, href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, hover: "hover:bg-black" },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const btn = `flex items-center justify-center rounded-full bg-slate-100 text-navy-900 transition hover:text-white ${compact ? "h-9 w-9" : "h-10 w-10"}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.name}`} title={`Share on ${l.name}`} className={`${btn} ${l.hover}`}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d={l.icon} />
          </svg>
        </a>
      ))}
      <button onClick={copy} aria-label="Copy link" title="Copy link" className={`${btn} hover:bg-brand-green`}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </button>
      {copied && <span className="text-xs font-medium text-brand-green">Link copied!</span>}
    </div>
  );
}
