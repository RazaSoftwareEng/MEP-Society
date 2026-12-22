"use client";

import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { events, type EventCategory } from "@/lib/data";

const categories: EventCategory[] = ["Seminar", "Training", "Webinar", "Site Visit", "Conference"];
/** Only offer filter tabs for categories that actually have events. */
const tabs: ("All" | EventCategory)[] = ["All", ...categories.filter((c) => events.some((e) => e.category === c))];

const badge: Record<EventCategory, string> = {
  Seminar: "bg-blue-50 text-brand-blue",
  Training: "bg-teal-50 text-brand-teal",
  Webinar: "bg-indigo-50 text-indigo-600",
  "Site Visit": "bg-amber-50 text-amber-600",
  Conference: "bg-green-50 text-brand-green",
};

export default function EventsExplorer({ limit }: { limit?: number }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const filtered = events.filter((e) => tab === "All" || e.category === tab).slice(0, limit);

  return (
    <div>
      {tabs.length > 2 && (
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              tab === t ? "bg-navy-900 text-white shadow-lg" : "bg-white text-navy-900 ring-1 ring-slate-200 hover:ring-brand-blue"
            }`}
          >
            {t === "All" ? "All Events" : `${t}s`}
          </button>
        ))}
      </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-center text-slate-500">No events in this category yet — check back soon.</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((e) => (
            <article
              key={e.title}
              className="group flex flex-col rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-brand-gradient px-3 py-2 text-center text-white">
                  <p className="text-2xl leading-none font-bold">{e.day}</p>
                  <p className="text-xs uppercase">{e.month}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[e.category]}`}>{e.category}</span>
              </div>
              <h3 className="mt-4 flex-1 font-semibold text-navy-900 group-hover:text-brand-blue">{e.title}</h3>
              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-brand-teal" /> {e.location}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-brand-teal" /> {e.time}
                </p>
              </div>
              <p className={`mt-3 text-xs font-semibold ${e.upcoming ? "text-brand-green" : "text-slate-400"}`}>
                {e.upcoming ? "● Registration open" : "Completed"}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
