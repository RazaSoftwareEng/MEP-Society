import Image from "next/image";
import { ArrowRight, CalendarDays, History, Users } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Skyline } from "../ui";
import { site } from "@/lib/data";

/** Quick link cards under the hero (History, Board, Activities). Hidden for now; set to true to show them again. */
const SHOW_QUICK_CARDS = false;

const quickCards = [
  { icon: History, title: "History", text: "Serving the MEP community since 2015", href: "/about#history" },
  { icon: Users, title: "Board & Committees", text: "Leadership and working committees", href: "/board" },
  { icon: CalendarDays, title: "Activities", text: "Seminars, trainings & site visits", href: "/events" },
];

export default function Hero() {
  return (
    <section className="relative">
      <div className={`relative overflow-hidden bg-hero pt-16 text-white md:pt-24 ${SHOW_QUICK_CARDS ? "pb-40" : "pb-20 md:pb-24"}`}>
        <div className="absolute inset-0 bg-grid" />
        <Skyline className="absolute inset-x-0 bottom-0 h-40 w-full text-white/[0.05]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-blue-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-lime" />
              MECHANICAL · ELECTRICAL · PLUMBING
            </p>
            <h1 className="text-4xl leading-tight font-extrabold md:text-6xl">
              MEP{" "}
              <span className="bg-gradient-to-r from-brand-sky to-brand-lime bg-clip-text text-transparent">
                Society
              </span>
              <span className="mt-4 block text-lg leading-snug font-normal text-blue-100/90 md:text-xl">
                {site.tagline} for Mechanical, Electrical &amp; Plumbing Engineers in Pakistan
              </span>
            </h1>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold tracking-widest">
              {site.pillars.map((p, i) => (
                <span key={p} className="flex items-center gap-2">
                  <span className={["text-brand-sky", "text-brand-teal", "text-brand-lime"][i]}>●</span>
                  {p.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/about">
                What is MEP Society <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/membership" variant="outline">
                Become a Member
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-sky/40 to-brand-lime/40 blur-3xl" />
            <div className="relative rounded-[2rem] bg-white p-8 shadow-2xl shadow-black/40">
              <Image src="/images/emblem.png" alt="MEP Society emblem" width={314} height={298} className="mx-auto w-full" priority />
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping quick cards */}
      {SHOW_QUICK_CARDS && (
      <div className="relative z-10 mx-auto -mt-24 grid max-w-6xl gap-5 px-4 md:grid-cols-3">
        {quickCards.map(({ icon: Icon, title, text, href }) => (
          <Link
            key={title}
            href={href}
            className="group flex items-center gap-4 rounded-2xl border-b-4 border-brand-green bg-white p-6 shadow-xl shadow-slate-900/10 transition hover:-translate-y-1"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <h3 className="font-semibold text-navy-900 group-hover:text-brand-blue">{title}</h3>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          </Link>
        ))}
      </div>
      )}
    </section>
  );
}
