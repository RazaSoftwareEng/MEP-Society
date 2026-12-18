import JsonLd from "../JsonLd";
import { SectionHeading } from "../ui";

const faqs = [
  {
    q: "What does MEP stand for?",
    a: "MEP stands for Mechanical, Electrical and Plumbing — the building services engineering disciplines that design and install heating, ventilation and air conditioning (HVAC), power and lighting, water supply and drainage, and related fire-safety systems in buildings.",
  },
  {
    q: "What is MEP Society?",
    a: "MEP Society is a professional forum for Mechanical, Electrical and Plumbing engineers in Pakistan. It organises trainings, technical seminars, webinars, site visits and networking events, and publishes the MEP Journal and technical articles for building services professionals.",
  },
  {
    q: "Where is MEP Society located?",
    a: "MEP Society's head office is at 797, 1st Floor, Block G4, Johar Town, Lahore, Pakistan, and we are active in Karachi, Lahore, Faisalabad, Multan and Islamabad. You can call or WhatsApp us on +92 323 0045613, call +92 334 6070617, or email info@mep.org.pk.",
  },
  {
    q: "Does MEP Society offer HVAC and MEP trainings in Lahore?",
    a: "Yes. MEP Society runs practical trainings and seminars on topics such as HVAC load calculation, duct design, electrical power distribution, fire protection and plumbing design. Upcoming sessions are listed on the Events page.",
  },
  {
    q: "Who can join MEP Society?",
    a: "Engineers, technologists, students and organisations working in or studying Mechanical, Electrical and Plumbing services can join. Student, Professional and Corporate memberships are available.",
  },
  {
    q: "Is MEP a good career in Pakistan?",
    a: "Yes. Almost every construction project needs MEP engineers, so the field offers steady demand and varied roles — design, site execution, BIM coordination, commissioning, facility management and sales — in Pakistan and abroad.",
  },
];

export default function HomeFaq() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Quick answers about MEP engineering and MEP Society." />
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100 open:ring-brand-blue/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                <h3>{f.q}</h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </section>
  );
}
