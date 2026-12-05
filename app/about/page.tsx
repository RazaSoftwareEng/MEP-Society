import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { ArrowUpRight, Droplets, Fan, Leaf, Users, Zap } from "lucide-react";
import { PageHeader, SectionHeading } from "@/components/ui";
import Timeline from "@/components/home/Timeline";
import { site } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "About Us – Forum for MEP Engineers in Pakistan",
  path: "/about",
  description:
    "Learn about MEP Society, a professional forum for Mechanical, Electrical & Plumbing engineers in Pakistan — our mission, pillars, disciplines and journey.",
  keywords: ["about MEP Society", "MEP engineering forum", "non-profit engineering society"],
});

const disciplines = [
  { icon: Fan, title: "Mechanical", text: "HVAC, refrigeration, ventilation, fire-fighting and energy recovery systems." },
  { icon: Zap, title: "Electrical", text: "Power distribution, lighting, low-current systems, renewables and protection." },
  { icon: Droplets, title: "Plumbing", text: "Water supply, drainage, water treatment, reuse and conservation." },
];

const pillars = [
  { icon: Users, title: "Connect", text: "Bringing together engineers, consultants, contractors, manufacturers and students.", color: "text-brand-blue" },
  { icon: ArrowUpRight, title: "Transition", text: "Supporting the shift to efficient, electrified and low-carbon building systems.", color: "text-brand-teal" },
  { icon: Leaf, title: "Sustain", text: "Promoting sustainable design, operation and lifelong professional development.", color: "text-brand-green" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About MEP Society" crumb="About" path="/about" />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-100">
            <Image src="/images/logo-horizontal.png" alt="MEP Society full logo" width={770} height={306} className="w-full" />
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title={site.tagline} />
            <div className="space-y-4 leading-relaxed text-slate-600">
              <p>
                MEP Society is a non-profit professional forum for engineers working in Mechanical, Electrical and
                Plumbing services. We bring practitioners together to share knowledge, raise technical standards and
                build careers.
              </p>
              <p>
                Through seminars, certified trainings, site visits, the MEP Journal and our annual summit, we help
                members stay current with codes, technologies and best practices — and connect with peers across the
                industry.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["1,500+", "Members"],
                ["120+", "Events held"],
                ["10+", "Years of service"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-slate-50 p-5 text-center">
                  <p className="text-gradient text-3xl font-extrabold">{n}</p>
                  <p className="text-sm text-slate-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Our Pillars" title="Connect · Transition · Sustain" />
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text, color }) => (
              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-md">
                <Icon className={`mx-auto h-12 w-12 ${color}`} />
                <h3 className={`mt-4 text-xl font-bold tracking-wider uppercase ${color}`}>{title}</h3>
                <p className="mt-3 text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Disciplines" title="What MEP Covers" />
          <div className="grid gap-6 md:grid-cols-3">
            {disciplines.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group rounded-2xl border border-slate-100 p-8 shadow-sm transition hover:border-transparent hover:bg-navy-900 hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy-900 group-hover:text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 group-hover:text-blue-100/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Timeline />
    </>
  );
}
