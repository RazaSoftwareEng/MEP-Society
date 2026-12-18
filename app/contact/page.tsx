import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SimpleForm from "@/components/SimpleForm";
import { PageHeader, SectionHeading } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us – Johar Town, Lahore",
  path: "/contact",
  description:
    "Contact MEP Society in Karachi, Lahore, Faisalabad, Multan and Islamabad. Head office: 797, Block G4, Johar Town, Lahore. Call +92 323 0045613 or +92 334 6070617.",
  keywords: ["contact MEP Society", "MEP Society Lahore", "MEP Johar Town", "MEP Society Karachi", "MEP Society Islamabad", "MEP Society Faisalabad", "MEP Society Multan"],
});

const mapQuery = encodeURIComponent("797 Block G4, Johar Town, Lahore, Pakistan");

const info = [
  { icon: MapPin, label: "Head Office", value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Phone, label: "Phone (Alternate)", value: site.phone2, href: site.phone2Href },
  { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: site.whatsappHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" crumb="Contact" path="/contact" />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading align="left" eyebrow="Get in Touch" title="We'd love to hear from you" />
            <div className="space-y-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex gap-4 rounded-2xl bg-slate-50 p-5 transition hover:bg-blue-50 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900">{label}</p>
                    <p className="text-sm text-slate-500">{value}</p>
                  </div>
                </a>
              ))}
              <div className="flex gap-4 rounded-2xl bg-slate-50 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Our Cities</p>
                  <p className="text-sm text-slate-500">{site.cities.join(" · ")}</p>
                </div>
              </div>
            </div>
            <iframe
              title="MEP Society office location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="mt-6 h-64 w-full rounded-2xl border-0 shadow-md"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
            <SimpleForm
              form="contact"
              submitLabel="Send Message"
              fields={[
                { name: "name", label: "Your Name" },
                { name: "email", label: "Email", type: "email" },
                { name: "phone", label: "Phone", type: "tel", required: false },
                { name: "subject", label: "Subject", type: "select", options: ["General Enquiry", "Membership", "Events & Training", "Sponsorship / Exhibition", "Media"] },
                { name: "message", label: "Message", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
