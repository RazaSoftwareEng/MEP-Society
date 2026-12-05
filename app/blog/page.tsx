import type { Metadata } from "next";
import { Droplets, Fan, Zap } from "lucide-react";
import BlogCard from "@/components/blog/BlogCard";
import { ButtonLink, PageHeader, SectionHeading } from "@/components/ui";
import { blogs } from "@/lib/blogs";
import { absUrl, pageMetadata, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "MEP Engineering Blog – HVAC, Electrical & Plumbing",
  path: "/blog",
  description:
    "Practical articles and technical guides on HVAC design, plumbing, electrical systems, solar PV and energy efficiency, written by MEP professionals.",
  keywords: ["MEP blog", "HVAC articles", "plumbing design guide", "electrical engineering blog", "solar PV design"],
});

const topics = [
  { icon: Fan, label: "HVAC", text: "Load calculation, air-side and chilled-water systems" },
  { icon: Zap, label: "Electrical", text: "Power distribution, protection and renewables" },
  { icon: Droplets, label: "Plumbing", text: "Water supply, drainage and water efficiency" },
];

export default function BlogPage() {
  const [latest, ...rest] = blogs;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "MEP Insights Blog",
          url: absUrl("/blog"),
          publisher: { "@id": `${siteUrl}/#organization` },
          blogPost: blogs.map((b) => ({
            "@type": "BlogPosting",
            headline: b.title,
            url: absUrl(`/blog/${b.slug}`),
            datePublished: b.date,
          })),
        }}
      />
      <PageHeader title="MEP Insights Blog" crumb="Blog" path="/blog" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Knowledge Sharing"
            title="Articles & Technical Guides"
            subtitle="Practical insights from MEP professionals — written for engineers, students and building owners."
          />

          <BlogCard post={latest} featured />

          {rest.length > 0 && (
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="What We Write About" title="Topics" />
          <div className="grid gap-6 md:grid-cols-3">
            {topics.map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-semibold text-navy-900">{label}</p>
                  <p className="text-sm text-slate-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-12 text-center text-white shadow-2xl">
            <div className="absolute inset-0 bg-grid" />
            <div className="relative">
              <h2 className="text-2xl font-bold md:text-3xl">Have expertise to share?</h2>
              <p className="mx-auto mt-3 max-w-xl text-blue-50/90">
                MEP Society welcomes articles from members on design, construction, operation and sustainability.
              </p>
              <div className="mt-6">
                <ButtonLink href="/contact" variant="light">
                  Submit an Article
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
