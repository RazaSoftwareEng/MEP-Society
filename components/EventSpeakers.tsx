import Image from "next/image";
import { mepConnect, mepConnectSpeakers } from "@/lib/data";
import { ButtonLink, SectionHeading } from "./ui";

const badge = {
  Speaker: "bg-[#B0141F] text-white",
  Panelist: "bg-navy-900 text-white",
  "Session Moderator": "bg-[#C09A40] text-white",
} as const;

/** MEP Connect 2027 speakers, panelists and moderator, shown with their official flyers. */
export default function EventSpeakers({ showAgendaLink = false }: { showAgendaLink?: boolean }) {
  return (
    <section id="speakers" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow={mepConnect.title}
          title="Speakers & Panelists"
          subtitle={`${mepConnect.weekday}, ${mepConnect.dateLabel} · ${mepConnect.venue}`}
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {mepConnectSpeakers.map((s) => (
            <article
              key={s.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <Image
                src={s.image}
                alt={`${s.label}: ${s.name}, ${s.role}. ${s.topic}. ${mepConnect.title}, ${mepConnect.dateLabel}, ${mepConnect.venue}.`}
                width={1080}
                height={1114}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <div className="p-5">
                <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase ${badge[s.label]}`}>
                  {s.label}
                </span>
                <h3 className="mt-3 text-lg font-bold text-navy-900">{s.name}</h3>
                <p className="text-sm text-slate-500">{s.role}</p>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm font-medium text-slate-700">{s.topic}</p>
              </div>
            </article>
          ))}
        </div>
        {showAgendaLink && (
          <div className="mt-12 text-center">
            <ButtonLink href="/events#agenda">View Full Agenda</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
