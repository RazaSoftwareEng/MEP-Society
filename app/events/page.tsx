import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import EventsExplorer from "@/components/EventsExplorer";
import { FeaturedEvent } from "@/components/home/FeaturedEvent";
import { PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Events & Activities",
  path: "/events",
  description:
    "Upcoming and recent MEP Society events — HVAC, electrical and plumbing seminars, full-day trainings, webinars, site visits and the MEP Connect Summit 2027 in Lahore.",
  keywords: ["MEP events", "HVAC training Lahore", "engineering seminars", "MEP webinars", "MEP Connect Summit 2027"],
});

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Events & Activities" crumb="Events" />
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Calendar"
            title="Recent & Upcoming Events"
            subtitle="Filter by type to find seminars, trainings, webinars, site visits and conferences."
          />
          <EventsExplorer />
        </div>
      </section>
      <FeaturedEvent />
    </>
  );
}
