import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BoardGrid from "@/components/BoardGrid";
import { PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Board of Governors 2026–27",
  path: "/board",
  description:
    "Meet the MEP Society Board of Governors 2026–27 and the committees leading training, events, membership, student activities and sustainability.",
  keywords: ["MEP Society board", "board of governors", "engineering committees"],
});

const committees = [
  "Technical & Publications",
  "Training & CPD",
  "Events & Conferences",
  "Membership & Outreach",
  "Student Activities",
  "Sustainability & Energy",
];

export default function BoardPage() {
  return (
    <>
      <PageHeader title="Board of Governors" crumb="Board" path="/board" />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Leadership" title="Board of Governors 2026 – 2027" />
          <BoardGrid />
        </div>
      </section>
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Get Involved" title="Committees" subtitle="Members can volunteer to serve on any of our working committees." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {committees.map((c, i) => (
              <div key={c} className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-md">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-lg font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-semibold text-navy-900">{c} Committee</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
