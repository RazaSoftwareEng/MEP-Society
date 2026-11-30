import { Download, Eye } from "lucide-react";
import { journals } from "@/lib/data";
import { SectionHeading } from "../ui";

const covers = [
  "from-navy-900 to-brand-blue",
  "from-brand-blue to-brand-teal",
  "from-brand-teal to-brand-green",
  "from-brand-green to-brand-lime",
];

export default function Journals() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Publications"
          title="Newsletter & Journal"
          subtitle="Technical articles, case studies and chapter highlights from the MEP community — read online or download."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {journals.map((j, i) => (
            <article key={j.title} className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`relative flex aspect-[3/4] flex-col justify-between bg-gradient-to-br p-6 text-white ${covers[i % covers.length]}`}>
                <div className="absolute inset-0 bg-grid opacity-50" />
                <div className="relative">
                  <p className="text-xs font-semibold tracking-[0.3em]">MEP SOCIETY</p>
                  <p className="mt-1 text-sm opacity-80">{j.issue}</p>
                </div>
                <h3 className="relative text-2xl leading-snug font-bold">{j.title}</h3>
                <p className="relative text-xs opacity-80">{j.date}</p>
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-navy-950/70 opacity-0 transition group-hover:opacity-100">
                  <button className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy-900">
                    <Eye className="h-4 w-4" /> Read
                  </button>
                  <button className="flex items-center gap-1.5 rounded-full bg-brand-green px-4 py-2 text-xs font-semibold text-white">
                    <Download className="h-4 w-4" /> PDF
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
