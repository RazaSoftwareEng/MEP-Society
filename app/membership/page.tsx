import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";
import SimpleForm from "@/components/SimpleForm";
import { PageHeader, SectionHeading } from "@/components/ui";
import { membershipTiers } from "@/lib/data";
import JsonLd from "@/components/JsonLd";

const faqs = [
  {
    q: "Who can become a member of MEP Society?",
    a: "Membership is open to engineers, technologists and professionals working in Mechanical, Electrical and Plumbing (MEP) services, as well as engineering students and organisations such as consultants, contractors and manufacturers.",
  },
  {
    q: "What are the benefits of membership?",
    a: "Members get access to seminars, webinars and site visits, discounted training fees, CPD certificates, the MEP Journal, the member directory and networking opportunities with professionals across the industry.",
  },
  {
    q: "How do I apply for membership?",
    a: "Choose a membership type and fill in the application form on this page. Our team will contact you with the next steps and payment details. You can also call or WhatsApp us on +92 323 0045613, or call +92 334 6070617.",
  },
  {
    q: "Is there a student membership?",
    a: "Yes. Student membership is designed for undergraduate and postgraduate engineering students and includes access to student chapter events, mentoring and discounted training.",
  },
  {
    q: "Can a company register its employees?",
    a: "Yes. Corporate membership allows an organisation to nominate up to 10 members and includes sponsorship and exhibition priority at MEP Society events.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Membership – Join Pakistan's MEP Engineers Network",
  path: "/membership",
  description:
    "Become a Student, Professional or Corporate member of MEP Society. Get CPD certificates, discounted MEP trainings, the MEP Journal and an industry network.",
  keywords: ["MEP Society membership", "join engineering society", "CPD certificates", "student membership"],
});

export default function MembershipPage() {
  return (
    <>
      <PageHeader title="Membership" crumb="Membership" path="/membership" />

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Join Us"
            title="Choose Your Membership"
            subtitle="Be part of a growing network of MEP professionals, students and organisations."
          />
          <div className="grid items-center gap-6 md:grid-cols-3">
            {membershipTiers.map((t) => (
              <div
                key={t.name}
                className={`rounded-3xl p-8 ${
                  t.highlighted
                    ? "bg-navy-900 text-white shadow-2xl shadow-blue-900/30 md:scale-105"
                    : "bg-white shadow-lg ring-1 ring-slate-100"
                }`}
              >
                {t.highlighted && (
                  <span className="mb-4 inline-block rounded-full bg-brand-lime px-3 py-1 text-xs font-bold text-navy-950">
                    MOST POPULAR
                  </span>
                )}
                <h3 className={`text-xl font-bold ${t.highlighted ? "" : "text-navy-900"}`}>{t.name}</h3>
                <p className="mt-4">
                  <span className={`text-4xl font-extrabold ${t.highlighted ? "" : "text-gradient"}`}>{t.price}</span>
                  <span className={`text-sm ${t.highlighted ? "text-blue-100/70" : "text-slate-400"}`}> {t.period}</span>
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="h-5 w-5 shrink-0 text-brand-green" /> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#apply"
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold ${
                    t.highlighted ? "bg-brand-gradient text-white" : "bg-slate-100 text-navy-900 hover:bg-slate-200"
                  }`}
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-slate-50 py-24">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading eyebrow="Application" title="Membership Application" />
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <SimpleForm
              form="membership"
              submitLabel="Submit Application"
              fields={[
                { name: "name", label: "Full Name" },
                { name: "email", label: "Email", type: "email" },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "tier", label: "Membership Type", type: "select", options: membershipTiers.map((t) => t.name) },
                { name: "org", label: "Organisation / University", full: true },
                { name: "discipline", label: "Discipline", type: "select", options: ["Mechanical", "Electrical", "Plumbing", "Other"] },
                { name: "experience", label: "Years of Experience", required: false },
                { name: "message", label: "Anything else we should know?", type: "textarea", required: false },
              ]}
            />
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100 open:ring-brand-blue/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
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
    </>
  );
}
