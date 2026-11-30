import { ArrowRight, CalendarDays, Droplets, Fan, Zap } from "lucide-react";
import type { NewsItem } from "@/lib/data";

const accents = {
  blue: { bg: "from-navy-900 to-brand-blue", icon: Fan },
  teal: { bg: "from-brand-blue to-brand-teal", icon: Zap },
  green: { bg: "from-brand-teal to-brand-green", icon: Droplets },
};

export default function NewsCard({ item }: { item: NewsItem }) {
  const { bg, icon: Icon } = accents[item.accent];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${bg}`}>
        <div className="absolute inset-0 bg-grid" />
        <Icon className="h-16 w-16 text-white/30 transition group-hover:scale-110" />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy-900">
          {item.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-semibold text-navy-900 group-hover:text-brand-blue">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-500">{item.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <span className="flex items-center gap-1.5 text-slate-400">
            <CalendarDays className="h-3.5 w-3.5" /> {item.date}
          </span>
          <span className="flex items-center gap-1 font-semibold text-brand-green">
            Learn more <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
