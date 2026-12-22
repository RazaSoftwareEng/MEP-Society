import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Quote } from "lucide-react";
import { board, events, news } from "@/lib/data";
import { Avatar, ButtonLink } from "../ui";

export default function PresidentMessage() {
  const president = board[0];
  const flagship = events.find((e) => e.category === "Conference" && e.upcoming)!;
  const latest = news[0];

  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_1.4fr_0.9fr]">
        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rotate-3 rounded-3xl bg-brand-gradient opacity-90" />
          <div className="relative flex aspect-[4/5] flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-slate-50 to-blue-50 p-6 text-center">
            <Avatar label={president.name} className="h-32 w-32 text-4xl" />
            <p className="mt-6 text-lg font-bold text-navy-900">{president.name}</p>
            <p className="text-sm text-brand-teal">President, MEP Society 2026–27</p>
          </div>
        </div>

        {/* Theme */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-brand-teal uppercase">Presidential Theme</p>
          <h2 className="mt-3 text-3xl font-bold text-navy-900 md:text-4xl">
            &ldquo;Engineering the Transition: <span className="text-gradient">Efficient, Resilient, Sustainable</span>&rdquo;
          </h2>
          <div className="relative mt-6 rounded-2xl bg-slate-50 p-6">
            <Quote className="absolute -top-4 left-6 h-8 w-8 rounded-full bg-brand-green p-1.5 text-white" />
            <p className="leading-relaxed text-slate-600">
              Buildings account for a large share of our energy and water use. As MEP professionals we hold the keys
              to making them efficient, safe and future-ready. This year we will focus on practical skills, open
              knowledge-sharing and a stronger network that connects students, consultants, contractors and industry.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/about">
              Read Full Message <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>

        {/* Side cards */}
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-xl">
            <p className="text-xs font-semibold tracking-widest text-brand-lime uppercase">Flagship Event</p>
            <h3 className="mt-2 text-xl font-bold">{flagship.title}</h3>
            <p className="mt-3 flex items-center gap-2 text-sm text-blue-100/80">
              <CalendarDays className="h-4 w-4" /> {Number(flagship.day)} {flagship.month} 2027
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-blue-100/80">
              <MapPin className="h-4 w-4" /> {flagship.location}
            </p>
            <Link href="/events" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-lime">
              Event details <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-100 p-6 shadow-lg">
            <p className="text-xs font-semibold tracking-widest text-brand-teal uppercase">Latest News</p>
            <h3 className="mt-2 font-semibold text-navy-900">{latest.title}</h3>
            <p className="mt-1 text-xs text-slate-400">{latest.date}</p>
            <Link href="/news" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
              Read more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
