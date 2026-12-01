import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { type BlogPost, formatDate, readingTime } from "@/lib/blogs";
import BlogCover from "./BlogCover";

export default function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative ${featured ? "lg:w-1/2" : ""}`}>
        <BlogCover category={post.category} size={featured ? "lg" : "md"} className={featured ? "h-60 lg:h-full lg:min-h-80" : "h-52"} />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900 shadow">
          {post.category}
        </span>
        {featured && (
          <span className="absolute top-4 right-4 rounded-full bg-brand-lime px-3 py-1 text-xs font-bold text-navy-950">
            LATEST
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10" : ""}`}>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {readingTime(post)} min read
          </span>
        </div>
        <h3
          className={`mt-3 font-bold text-navy-900 transition group-hover:text-brand-blue ${
            featured ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {post.title}
        </h3>
        <p className={`mt-3 flex-1 text-slate-500 ${featured ? "" : "text-sm"}`}>{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green">
          Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
