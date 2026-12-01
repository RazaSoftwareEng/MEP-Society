import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { Skyline, SocialIcons } from "./ui";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Board of Governors", href: "/board" },
  { label: "Events & Activities", href: "/events" },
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
          <form className="flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
            <input
              type="email"
              required
              placeholder="Your email"
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-blue-100/50 focus:outline-none"
            />
            <button className="bg-brand-gradient px-5 text-sm font-semibold text-white">Join</button>
          </form>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Mechanical · Electrical · Plumbing</p>
        </div>
      </div>
    </footer>
  );
}
