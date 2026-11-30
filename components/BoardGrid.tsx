import { board } from "@/lib/data";
import { Avatar } from "./ui";

export default function BoardGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {board.slice(0, limit).map((m) => (
        <div
          key={m.role}
          className="group rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="mx-auto w-fit rounded-full bg-brand-gradient p-1">
            <Avatar label={m.role} className="h-24 w-24 border-4 border-white text-2xl" />
          </div>
          <h3 className="mt-4 font-semibold text-navy-900">{m.name}</h3>
          <p className="text-sm font-medium text-brand-green">{m.role}</p>
          <p className="mt-3 text-sm text-slate-500">{m.bio}</p>
        </div>
      ))}
    </div>
  );
}
