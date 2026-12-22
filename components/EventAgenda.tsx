import { Clock, Coffee } from "lucide-react";
import { mepConnect, mepConnectAgenda, type AgendaPerson } from "@/lib/data";
import { SectionHeading } from "./ui";

function Person({ p }: { p: AgendaPerson }) {
  return (
    <span className="block">
      <span className="font-semibold text-navy-900">{p.name}</span>
      {p.org && <span className="text-slate-500"> · {p.org}</span>}
    </span>
  );
}

/** MEP Connect 2027 programme: a table on desktop, stacked cards on phones. */
export default function EventAgenda() {
  return (
    <section id="agenda" className="scroll-mt-24 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow={mepConnect.title}
          title="Event Agenda"
          subtitle={`${mepConnect.weekday}, ${mepConnect.dateLabel} · ${mepConnect.venue}`}
        />

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
          {/* Column headings (desktop) */}
          <div className="hidden grid-cols-[190px_1fr_300px] bg-navy-900 text-xs font-bold tracking-[0.2em] text-brand-lime uppercase md:grid">
            <div className="px-6 py-4">Time</div>
            <div className="px-6 py-4">Session</div>
            <div className="px-6 py-4">Presenter</div>
          </div>

          <ol>
            {mepConnectAgenda.map((item) => (
              <li
                key={item.time}
                className={`grid gap-2 border-t border-slate-100 px-5 py-5 first:border-t-0 md:grid-cols-[190px_1fr_300px] md:gap-0 md:px-0 md:py-0 ${
                  item.isBreak ? "bg-amber-50" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-brand-blue md:px-6 md:py-5 md:text-slate-700">
                  <Clock className="h-4 w-4 shrink-0 md:hidden" />
                  {item.time}
                </div>
                <div
                  className={`flex items-center gap-2 md:border-l md:border-slate-100 md:px-6 md:py-5 ${
                    item.isBreak ? "font-bold text-amber-800" : "font-medium text-navy-900"
                  }`}
                >
                  {item.isBreak && <Coffee className="h-4 w-4 shrink-0" />}
                  {item.session}
                </div>
                <div className="text-sm md:border-l md:border-slate-100 md:px-6 md:py-5">
                  {item.speaker && <Person p={item.speaker} />}
                  {item.panel && (
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs font-bold tracking-wider text-brand-green uppercase">Session Facilitator</p>
                        <Person p={item.panel.facilitator} />
                      </div>
                      <div>
                        <p className="text-xs font-bold tracking-wider text-brand-green uppercase">Experts</p>
                        {item.panel.experts.map((p) => (
                          <Person key={p.name} p={p} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-6 text-center text-sm font-bold tracking-[0.18em] text-navy-900 uppercase">{mepConnect.slogan}</p>
      </div>
    </section>
  );
}
