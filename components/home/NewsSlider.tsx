"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { news } from "@/lib/data";

const slides = news.slice(0, 3);

export default function NewsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const go = (d: number) => setIndex((i) => (i + d + slides.length) % slides.length);
  const s = slides[index];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand-teal uppercase">Announcement</p>
        <h2 className="mt-2 text-3xl font-bold text-navy-900 md:text-4xl">Latest News</h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-brand-gradient" />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div key={index} className="animate-fade-in">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">{s.tag}</span>
            <h3 className="mt-4 text-2xl font-bold text-navy-900">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-slate-600">{s.excerpt}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <CalendarDays className="h-4 w-4" /> {s.date}
            </p>
            <Link
              href="/news"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="relative flex aspect-video items-end overflow-hidden rounded-3xl bg-hero p-8 text-white shadow-2xl">
              <div className="absolute inset-0 bg-grid" />
              <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-brand-lime/30 blur-3xl" />
              <div className="relative">
                <p className="text-xs tracking-[0.3em] text-brand-lime">MEP SOCIETY</p>
                <p className="mt-2 text-2xl font-bold">{s.tag}</p>
                <p className="text-sm text-blue-100/80">{s.date}</p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} aria-label="Previous" className="rounded-full border border-slate-200 p-2 text-navy-900 hover:bg-navy-900 hover:text-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-brand-green" : "w-2.5 bg-slate-300"}`}
                />
              ))}
              <button onClick={() => go(1)} aria-label="Next" className="rounded-full border border-slate-200 p-2 text-navy-900 hover:bg-navy-900 hover:text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
