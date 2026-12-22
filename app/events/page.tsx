import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import EventsExplorer from "@/components/EventsExplorer";
import EventSpeakers from "@/components/EventSpeakers";
import EventAgenda from "@/components/EventAgenda";
import { FeaturedEvent } from "@/components/home/FeaturedEvent";
import JsonLd from "@/components/JsonLd";
import { PageHeader, SectionHeading } from "@/components/ui";
import { events, eventsAreConfirmed, site } from "@/lib/data";
import { absUrl, siteUrl } from "@/lib/seo";

const eventsJsonLd = events
  .filter((e) => e.upcoming)
  .map((e) => {
    const online = e.location.startsWith("Online");
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: e.title,
      startDate: e.date,
      endDate: e.endDate ?? e.date,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: online
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
      location: online
        ? { "@type": "VirtualLocation", url: absUrl("/events") }
        : {
            "@type": "Place",
            name: e.location,
            address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
          },
      description: `${e.category} by ${site.name}: ${e.title}.`,
      image: `${siteUrl}/og-image.jpg`,
      organizer: { "@type": "Organization", name: site.name, url: siteUrl },
      url: absUrl("/events"),
    };
  });

export const metadata: Metadata = pageMetadata({
  title: "MEP Events, Trainings & Seminars in Lahore",
  path: "/events",
  description:
    "MEP Connect 2027 by MEP Society: 9 January 2027 at Faletti's Hotel, Lahore. Programme starts 10:30 AM. Registration PKR 5,000, limited seats.",
  keywords: ["MEP events", "HVAC training Lahore", "engineering seminars", "MEP webinars", "MEP Connect 2027", "MEP Connect Lahore"],
});

export default function EventsPage() {
  return (
    <>
      {eventsAreConfirmed && <JsonLd data={eventsJsonLd} />}
      <PageHeader title="Events & Activities" crumb="Events" path="/events" />
      <FeaturedEvent />
      <EventSpeakers />
      <EventAgenda />
      {/* The calendar only adds something when there is more than one event to list */}
      {events.length > 1 && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeading
              eyebrow="Calendar"
              title="Recent & Upcoming Events"
              subtitle="Filter by type to find seminars, trainings, webinars, site visits and conferences."
            />
            <EventsExplorer />
          </div>
        </section>
      )}
    </>
  );
}
