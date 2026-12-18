import Hero from "@/components/home/Hero";
import PresidentMessage from "@/components/home/PresidentMessage";
import Timeline from "@/components/home/Timeline";
import Journals from "@/components/home/Journals";
import NewsSlider from "@/components/home/NewsSlider";
import { ExpertsZone, FeaturedEvent } from "@/components/home/FeaturedEvent";
import EventsExplorer from "@/components/EventsExplorer";
import NewsCard from "@/components/NewsCard";
import BoardGrid from "@/components/BoardGrid";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { news } from "@/lib/data";
import { blogs } from "@/lib/blogs";
import BlogCard from "@/components/blog/BlogCard";
import type { Metadata } from "next";
import { absUrl, defaultDescription, pageMetadata, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import SeoIntro from "@/components/home/SeoIntro";
import HomeFaq from "@/components/home/HomeFaq";

/** Board section is hidden until the real member names and photos are ready. Set to true to show it again. */
const SHOW_BOARD = false;

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: defaultDescription,
  keywords: ["MEP Society Pakistan", "MEP engineers Lahore", "HVAC training Lahore", "MEP seminars", "MEP Journal", "what is MEP"],
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "MEP Society",
          alternateName: ["MEP Society Pakistan", "mep.org.pk"],
          url: absUrl("/"),
          description: defaultDescription,
          inLanguage: "en",
          publisher: { "@id": `${siteUrl}/#organization` },
        }}
      />
      <Hero />
      <SeoIntro />
      <PresidentMessage />
      <Timeline />
      <Journals />
      <NewsSlider />
      <FeaturedEvent />
      <ExpertsZone />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Society's Activities"
            title="Recent & Upcoming Events"
            subtitle="Seminars, hands-on trainings, webinars and site visits for MEP professionals and students."
          />
          <EventsExplorer limit={8} />
          <div className="mt-12 text-center">
            <ButtonLink href="/events">View All Events & Activities</ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Society Impact"
            title="News & Updates"
            subtitle="Achievements, announcements and highlights from across the MEP Society community."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => (
              <NewsCard key={n.title} item={n} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/news">View All News & Updates</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="MEP Insights"
            title="From Our Blog"
            subtitle="Technical articles and practical guides written by MEP professionals."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/blog">Read All Articles</ButtonLink>
          </div>
        </div>
      </section>

      {SHOW_BOARD && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeading eyebrow="Leadership" title="Board of Governors" subtitle="2026 – 2027" />
            <BoardGrid limit={8} />
            <div className="mt-12 text-center">
              <ButtonLink href="/board">Full Board & Committees</ButtonLink>
            </div>
          </div>
        </section>
      )}

      <HomeFaq />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-14 text-center text-white shadow-2xl md:px-16">
            <div className="absolute inset-0 bg-grid" />
            <div className="relative">
              <h2 className="text-3xl font-bold md:text-4xl">Grow your career with the MEP community</h2>
              <p className="mx-auto mt-4 max-w-2xl text-blue-50/90">
                Get access to trainings, CPD certificates, the MEP Journal and a network of 1,500+ engineers.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <ButtonLink href="/membership" variant="light">
                  Become a Member
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline">
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
