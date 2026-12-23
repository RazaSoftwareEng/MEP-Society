import Image from "next/image";
import { mepConnect, mepConnectSpeakers, type EventSpeaker } from "@/lib/data";
import { ButtonLink, SectionHeading } from "./ui";

const badge: Record<EventSpeaker["label"], string> = {
  "Keynote Speaker": "bg-[#C09A40] text-white",
  Speaker: "bg-[#B0141F] text-white",
  Panelist: "bg-navy-900 text-white",
  "Session Moderator": "bg-[#C09A40] text-white",
};

/** Card widths: up to 3 per row (2 on tablets, 1 on phones). Gaps are 1.5rem, so each width subtracts its share. */
const cardWidth = "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]";
const rowWidth = { 1: "w-full max-w-md", 2: cardWidth, 3: cardWidth } as const;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function SpeakerCard({ s }: { s: EventSpeaker }) {
  const featured = s.tier === 1;
  return (
    <article
      className={`${rowWidth[s.tier]} group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/5 ring-1 transition hover:-translate-y-1 hover:shadow-2xl ${
        featured ? "ring-2 ring-[#C09A40]" : "ring-slate-200"
      }`}
    >
      {s.image ? (
        <Image
          src={s.image}
          alt={`${s.label}: ${s.name}, ${s.role}. ${s.topic}. ${mepConnect.title}, ${mepConnect.dateLabel}, ${mepConnect.venue}.`}
          width={1080}
          height={1114}
          sizes={featured ? "448px" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="h-auto w-full"
        />
      ) : (
        // No flyer yet: a branded card with initials, same shape as the flyers
        <div className="relative flex aspect-[1080/1114] w-full flex-col items-center justify-center bg-[radial-gradient(90%_80%_at_50%_40%,#3a3b3f_0%,#26272a_45%,#18191b_100%)] text-white">
          <span className="absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#B0141F_0_50%,#C09A40_50%_100%)]" />
          <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#C09A40] text-3xl font-extrabold">
            {initials(s.name)}
          </span>
          <span className="mt-4 px-4 text-center text-lg font-extrabold uppercase">{s.name}</span>
          <span className="mt-1 text-xs font-bold tracking-[0.25em] text-[#C09A40] uppercase">{mepConnect.title}</span>
        </div>
      )}
      <div className={featured ? "p-6 text-center" : "flex-1 p-5"}>
        <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase ${badge[s.label]}`}>
          {s.label}
        </span>
        <h3 className={`mt-3 font-bold text-navy-900 ${featured ? "text-2xl" : "text-lg"}`}>{s.name}</h3>
        <p className={`text-slate-500 ${featured ? "text-base" : "text-sm"}`}>{s.role}</p>
        <p className={`mt-3 border-t border-slate-100 pt-3 text-sm font-medium text-slate-700`}>{s.topic}</p>
      </div>
    </article>
  );
}

/** MEP Connect 2027 speakers: the featured speaker on top, then everyone else three per row (tier 2 before tier 3). */
export default function EventSpeakers({ showAgendaLink = false }: { showAgendaLink?: boolean }) {
  const rows = [
    mepConnectSpeakers.filter((s) => s.tier === 1),
    [...mepConnectSpeakers.filter((s) => s.tier === 2), ...mepConnectSpeakers.filter((s) => s.tier === 3)],
  ].filter((r) => r.length);
  return (
    <section id="speakers" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow={mepConnect.title}
          title="Speakers & Panelists"
          subtitle={`${mepConnect.weekday}, ${mepConnect.dateLabel} · ${mepConnect.venue}`}
        />
        <div className="space-y-6">
          {rows.map((row) => (
            <div key={row[0].name} className="flex flex-wrap items-stretch justify-center gap-6">
              {row.map((s) => (
                <SpeakerCard key={s.name} s={s} />
              ))}
            </div>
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
