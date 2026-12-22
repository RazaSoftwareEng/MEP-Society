"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { mepConnect } from "@/lib/data";

/**
 * Shows the MEP Connect 2027 flyer every time the homepage is opened or refreshed, until the event day has passed.
 * It does not show on other pages, or when moving back to the homepage from inside the site
 * (this component lives in the root layout, so the check below runs only on a full page load).
 */
export default function EventPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    // Stop showing the popup after the event day
    const eventOver = new Date() > new Date(`${mepConnect.date}T23:59:59+05:00`);
    if (eventOver) return;
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
    // Run on the first (full) page load only, not on in-site navigation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={`${mepConnect.title} — ${mepConnect.dateLabel}, ${mepConnect.venue}`}
    >
      <div className="relative w-full max-w-[460px]" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          onClick={close}
          aria-label="Close"
          className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900 shadow-xl transition hover:scale-110"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
          <Image
            src={mepConnect.flyer}
            alt={`${mepConnect.title}: ${mepConnect.dateLabel}, ${mepConnect.venue}. ${mepConnect.time}. Registration fee ${mepConnect.fee}.`}
            width={1080}
            height={1350}
            priority
            className="block h-auto max-h-[68vh] w-full object-contain"
          />
          <div className="flex gap-3 p-4">
            <a
              href={mepConnect.registerHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex-1 rounded-full bg-[#B0141F] px-5 py-3 text-center text-sm font-bold tracking-wide text-white transition hover:brightness-110"
            >
              REGISTER NOW
            </a>
            <Link
              href="/events"
              onClick={close}
              className="flex-1 rounded-full border-2 border-navy-900 px-5 py-3 text-center text-sm font-bold tracking-wide text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              EVENT DETAILS
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
