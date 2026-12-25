import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { Skyline, SocialIcons } from "./ui";
import NewsletterForm from "./NewsletterForm";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Board of Governors", href: "/board" },
  { label: "Events & Activities", href: "/events" },
  { label: "Speakers", href: "/speakers" },
  { label: "News & Updates", href: "/news" },
  { label: "Blog", href: "/blog" },
  { label: "Membership", href: "/membership" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-blue-100/80">
      <Skyline className="absolute inset-x-0 top-0 h-20 w-full rotate-180 text-white/[0.03]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 inline-flex rounded-xl bg-white px-3 py-2">
            <Image src="/images/logo-horizontal.png" alt="MEP Society" width={770} height={306} className="h-16 w-auto" />
          </div>
          <p className="text-sm leading-relaxed">
            {site.name} — a {site.tagline.toLowerCase()} for Mechanical, Electrical & Plumbing engineers.
          </p>
          <p className="mt-3 text-sm font-semibold tracking-wider text-white">
            {site.pillars.join(" · ").toUpperCase()}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Our Office</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" /> {site.address}
            </li>
            <li className="flex gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>{site.cities.join(" · ")}</span>
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-brand-lime">
                <Phone className="h-4 w-4 shrink-0 text-brand-lime" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-brand-lime">
                <Mail className="h-4 w-4 shrink-0 text-brand-lime" /> {site.email}
              </a>
            </li>
          </ul>
          <SocialIcons className="mt-5 text-white" />
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:pl-1 hover:text-brand-lime">
                  › {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Newsletter</h3>
          <p className="mb-4 text-sm">Join our mailing list for events, trainings and journal releases.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="relative border-t border-white/10">
        {/* Extra bottom padding on phones keeps the credit clear of the floating call/WhatsApp buttons */}
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 pt-5 pb-24 text-xs md:flex-row md:pb-5">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a
            href="https://www.nextvision-technologies.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Powered by Next Vision Technologies (opens in a new tab)"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-white/25 hover:bg-white/10"
          >
            <span className="text-slate-400">Powered by</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <defs>
                <linearGradient id="nv-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <path d="M4 3h4.2l7.6 11.1V3H20v18h-4.2L8.2 9.9V21H4z" fill="url(#nv-grad)" />
            </svg>
            <span className="font-bold text-white">Next Vision Technologies</span>
          </a>
          <p>Mechanical · Electrical · Plumbing</p>
        </div>
      </div>
    </footer>
  );
}
