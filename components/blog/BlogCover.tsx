import { Boxes, Building2, Droplets, Fan, Flame, GraduationCap, Zap } from "lucide-react";
import type { BlogPost } from "@/lib/blogs";
import { Skyline } from "../ui";

const styles: Record<BlogPost["category"], { bg: string; icon: typeof Fan }> = {
  HVAC: { bg: "from-navy-900 via-navy-800 to-brand-blue", icon: Fan },
  Electrical: { bg: "from-navy-800 via-brand-blue to-brand-teal", icon: Zap },
  Plumbing: { bg: "from-brand-blue via-brand-teal to-brand-green", icon: Droplets },
  Guide: { bg: "from-navy-950 via-navy-900 to-brand-teal", icon: Building2 },
  Career: { bg: "from-brand-teal via-brand-green to-brand-lime", icon: GraduationCap },
  BIM: { bg: "from-navy-900 via-brand-blue to-brand-green", icon: Boxes },
  Fire: { bg: "from-navy-950 via-red-900 to-orange-600", icon: Flame },
};

/** Branded cover art used until real cover photos are added. */
export default function BlogCover({
  category,
  className = "",
  size = "md",
}: {
  category: BlogPost["category"];
  className?: string;
  size?: "md" | "lg";
}) {
  const { bg, icon: Icon } = styles[category];
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${bg} ${className}`}>
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brand-lime/20 blur-3xl" />
      <Skyline className="absolute inset-x-0 bottom-0 h-1/3 w-full text-black/15" />
      <Icon
        className={`relative text-white/25 transition duration-500 group-hover:scale-110 group-hover:rotate-6 ${
          size === "lg" ? "h-28 w-28" : "h-16 w-16"
        }`}
        strokeWidth={1.25}
      />
    </div>
  );
}
