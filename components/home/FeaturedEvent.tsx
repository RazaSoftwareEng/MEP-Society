import { CalendarDays, Clock, MapPin, Phone, Play, Quote, Ticket } from "lucide-react";
import { mepConnect } from "@/lib/data";
import { ButtonLink, Skyline } from "../ui";

export function FeaturedEvent() {
  return (
    <section id="mep-connect" className="relative overflow-hidden bg-brand-gradient py-20 text-white">
      <div className="absolute inset-0 bg-grid" />
      <Skyline className="absolute inset-x-0 bottom-0 h-28 w-full text-black/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-brand-lime uppercase">{mepConnect.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-extrabold md:text-5xl">{mepConnect.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-blue-50/90">{mepConnect.tagline}.</p>
          <p className="mt-3 text-sm font-bold tracking-[0.18em] text-brand-lime uppercase">{mepConnect.slogan}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={mepConnect.registerHref} variant="light">
              Register Now
            </ButtonLink>
            <ButtonLink href="/speakers" variant="outline">
              Speakers
            </ButtonLink>
            <ButtonLink href="/events#agenda" variant="outline">
              Agenda
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Become an Exhibitor
            </ButtonLink>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { icon: CalendarDays, label: "Date", value: mepConnect.dateLabel },
            { icon: MapPin, label: "Venue", value: mepConnect.venue },
            { icon: Clock, label: "Time", value: mepConnect.time },
            { icon: Ticket, label: "Registration Fee · Limited Seats", value: mepConnect.fee },
            { icon: Phone, label: "Registration & Info", value: mepConnect.phone, href: mepConnect.phoneHref },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
              <Icon className="h-8 w-8 shrink-0 text-brand-lime" />
              <div>
                <p className="text-xs tracking-wider text-blue-50/70 uppercase">{label}</p>
                {href ? (
                  <a href={href} className="font-semibold hover:text-brand-lime">
                    {value}
                  </a>
                ) : (
                  <p className="font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExpertsZone() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
      <div className="absolute inset-0 bg-grid" />
      <div className="relative mx-auto max-w-5xl px-4 text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand-lime uppercase">Knowledge Hub</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Experts&apos; Zone</h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-brand-gradient" />
        <blockquote className="mx-auto mt-10 max-w-3xl text-lg text-blue-100/90 italic md:text-xl">
          <Quote className="mx-auto mb-4 h-8 w-8 text-brand-lime" />
          A well-designed MEP system is invisible to the occupant — it simply delivers comfort, safety and efficiency,
          day after day. That is the standard our profession should hold itself to.
        </blockquote>
        <p className="mt-4 text-sm font-semibold text-brand-lime">— Guest Speaker, MEP Society Technical Seminar</p>

        <div className="group relative mx-auto mt-12 flex aspect-video max-w-3xl cursor-pointer items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 via-brand-blue to-brand-teal shadow-2xl ring-1 ring-white/10">
          <div className="absolute inset-0 bg-grid" />
          <Skyline className="absolute inset-x-0 bottom-0 h-24 w-full text-black/20" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-navy-900 shadow-xl transition group-hover:scale-110">
            <Play className="ml-1 h-8 w-8 fill-current" />
          </div>
          <p className="absolute bottom-6 left-6 text-left text-sm font-semibold">
            Panel: Energy-Efficient HVAC for Hot Climates
          </p>
        </div>
      </div>
    </section>
  );
}
