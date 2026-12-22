"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, ChevronDown, History, Landmark, Mail, Menu, Newspaper, Phone, Users, X } from "lucide-react";
import { announcements, navItems, site } from "@/lib/data";
import { SocialIcons } from "./ui";

/** Repeat the announcements so the scrolling ticker stays full even with a single item. */
const tickerItems = Array.from({ length: Math.ceil(2 / Math.max(1, announcements.length)) }, () => announcements).flat();

const navIcons = { users: Users, landmark: Landmark, history: History, calendar: Calendar, newspaper: Newspaper };

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Top contact bar */}
      <div className="bg-navy-950 text-xs text-blue-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-1 px-4 py-2">
          <div className="flex items-center gap-3 sm:gap-5">
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-brand-lime">
              <Phone className="h-3.5 w-3.5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-brand-lime sm:flex">
              <Mail className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">Follow us:</span>
            <SocialIcons size="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-lg shadow-slate-900/5" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <Link href="/" className="flex items-center" aria-label="MEP Society home">
            <Image
              src="/images/logo-horizontal.png"
              alt="MEP Society — Forum for Professional Development and Networking"
              width={770}
              height={306}
              className="h-14 w-auto sm:h-16"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition xl:px-4 ${
                    isActive(item.href) ? "text-brand-blue" : "text-navy-900 hover:text-brand-blue"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />}
                </Link>
                {isActive(item.href) && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient xl:inset-x-4" />
                )}
                {item.children && (
                  <div className="invisible absolute top-full left-0 w-80 translate-y-2 pt-3 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="space-y-1 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl">
                      {item.children.map((c) => {
                        const Icon = navIcons[c.icon];
                        return (
                          <Link
                            key={c.href}
                            href={c.href}
                            className="group/card flex items-center gap-3 rounded-xl p-3 transition hover:bg-blue-50"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-blue transition group-hover/card:bg-brand-gradient group-hover/card:text-white">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-navy-900">{c.label}</span>
                              <span className="block text-xs text-slate-500">{c.desc}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/membership"
              className="hidden rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-md hover:brightness-110 sm:inline-block"
            >
              Become a Member
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="rounded-md p-2 text-navy-900 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-slate-100 py-2">
                <Link href={item.href} className="block py-1 font-medium text-navy-900">
                  {item.label}
                </Link>
                {item.children?.map((c) => (
                  <Link key={c.href} href={c.href} className="block py-1 pl-4 text-sm text-slate-500">
                    {c.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href="/membership"
              className="mt-4 block rounded-full bg-brand-gradient py-2.5 text-center text-sm font-semibold text-white"
            >
              Become a Member
            </Link>
          </nav>
        )}
      </header>

      {/* Announcement ticker */}
      <div className="flex overflow-hidden bg-brand-gradient text-sm text-white">
        <span className="z-10 shrink-0 bg-brand-lime px-4 py-2 font-bold text-navy-950">UPCOMING</span>
        {/* Pauses while the cursor is over it (or a finger is on it), and for users who prefer reduced motion */}
        <div className="group relative min-w-0 flex-1 overflow-hidden py-2">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]">
            {[...tickerItems, ...tickerItems].map((a, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
