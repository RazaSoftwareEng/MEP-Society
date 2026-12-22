import type { Metadata } from "next";
import EventSpeakers from "@/components/EventSpeakers";
import { PageHeader } from "@/components/ui";
import { mepConnect, mepConnectSpeakers } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Speakers – ${mepConnect.title}`,
  path: "/speakers",
  description: `Speakers, panelists and moderator at ${mepConnect.title}, ${mepConnect.dateLabel}, ${mepConnect.venue}: ${mepConnectSpeakers
    .map((s) => s.name)
    .join(", ")}.`,
  keywords: ["MEP Connect 2027 speakers", "MEP Connect speakers", "MEP Society speakers", ...mepConnectSpeakers.map((s) => s.name)],
});

export default function SpeakersPage() {
  return (
    <>
      <PageHeader title="Speakers" crumb="Speakers" path="/speakers" />
      <EventSpeakers showAgendaLink />
    </>
  );
}
