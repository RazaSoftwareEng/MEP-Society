import { milestones } from "@/lib/data";
import { Skyline } from "../ui";

/** "Our Journey" timeline (homepage and About page). Hidden for now; set to true to show it again. */
const SHOW_TIMELINE = false;

export default function Timeline() {
  if (!SHOW_TIMELINE) return null;
  return (
    <section id="history" className="relative overflow-hidden bg-hero py-20 text-white">
      <div className="absolute inset-0 bg-grid" />
      <Skyline className="absolute inset-x-0 bottom-0 h-24 w-full text-white/[0.05]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <p className="mb-10 text-center text-sm font-semibold tracking-[0.2em] text-brand-lime uppercase">Our Journey</p>
        <div className="relative grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          <div className="absolute top-[3.25rem] right-0 left-0 hidden h-0.5 bg-gradient-to-r from-brand-sky via-brand-teal to-brand-lime lg:block" />
          {milestones.map((m) => (
            <div key={m.year} className="relative px-3 text-center">
              <p className="text-4xl font-extrabold md:text-5xl">{m.year}</p>
              <span className="relative z-10 mx-auto mt-3 block h-4 w-4 rounded-full border-4 border-navy-900 bg-brand-lime ring-2 ring-brand-lime" />
              <p className="mt-4 text-sm text-blue-100/80">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
