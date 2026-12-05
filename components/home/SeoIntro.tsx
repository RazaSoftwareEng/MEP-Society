import Link from "next/link";
import { ArrowRight, Droplets, Fan, Zap } from "lucide-react";
import { SectionHeading } from "../ui";

const disciplines = [
  {
    icon: Fan,
    title: "Mechanical & HVAC",
    text: "Air conditioning, ventilation, chillers, VRF, ductwork and fire-fighting systems — designed for Pakistan's hot and humid climate.",
    href: "/blog/hvac-cooling-load-calculation-mistakes",
    link: "HVAC load calculation guide",
  },
  {
    icon: Zap,
    title: "Electrical",
    text: "Power distribution, lighting, standby generation, earthing, low-current systems and rooftop solar PV for modern buildings.",
    href: "/blog/rooftop-solar-pv-integration-commercial-buildings",
    link: "Solar PV integration guide",
  },
  {
    icon: Droplets,
    title: "Plumbing",
    text: "Water supply, drainage, pumping, water treatment and water-efficient design for residential and high-rise buildings.",
    href: "/blog/water-efficient-plumbing-design-high-rise-buildings",
    link: "Water-efficient plumbing guide",
  },
];

/** Keyword-rich introduction that tells visitors (and search engines) what MEP Society does. */
export default function SeoIntro() {
  return (
    <section className="pt-24 pb-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Pakistan's Community for MEP Engineers"
            />
            <div className="space-y-4 leading-relaxed text-slate-600">
              <p>
                <strong className="text-navy-900">MEP Society</strong> is a professional forum for{" "}
                <strong className="text-navy-900">Mechanical, Electrical and Plumbing (MEP) engineers</strong> in
                Pakistan, with our head office in Johar Town, Lahore and members in Karachi, Lahore, Faisalabad, Multan and Islamabad. We bring together design consultants, contractors, manufacturers,
                facility managers and engineering students to share knowledge and raise the standard of building
                services engineering.
              </p>
              <p>
                Through <Link href="/events" className="font-medium text-brand-blue underline-offset-4 hover:underline">HVAC, electrical and plumbing trainings</Link>,
                technical seminars, site visits, the MEP Journal and our{" "}
                <Link href="/blog" className="font-medium text-brand-blue underline-offset-4 hover:underline">engineering blog</Link>, we help members stay
                current with codes, technologies and best practice — and build the professional network that grows
                careers.
              </p>
              <p>
                New to the field? Start with our guide{" "}
                <Link href="/blog/what-is-mep-engineering" className="font-medium text-brand-blue underline-offset-4 hover:underline">
                  What is MEP engineering?
                </Link>{" "}
                or explore{" "}
                <Link href="/membership" className="font-medium text-brand-blue underline-offset-4 hover:underline">
                  student and professional membership
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {disciplines.map(({ icon: Icon, title, text, href, link }) => (
              <div key={title} className="flex gap-5 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100 transition hover:bg-white hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
                  <Link href={href} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:gap-2">
                    {link} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
