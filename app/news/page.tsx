import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import NewsCard from "@/components/NewsCard";
import Journals from "@/components/home/Journals";
import { PageHeader, SectionHeading } from "@/components/ui";
import { news } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "News & Updates from the MEP Community",
  path: "/news",
  description:
    "Latest news, announcements and achievements from MEP Society, plus MEP Journal and newsletter issues for building services professionals.",
  keywords: ["MEP news", "MEP Journal", "engineering newsletter"],
});

export default function NewsPage() {
  return (
    <>
      <PageHeader title="News & Updates" crumb="News" path="/news" />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Society Impact" title="Latest from MEP Society" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => (
              <NewsCard key={n.title} item={n} />
            ))}
          </div>
        </div>
      </section>
      <Journals />
    </>
  );
}
