import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ChevronRight, Clock, Lightbulb, Quote, Tag } from "lucide-react";
import BlogCard from "@/components/blog/BlogCard";
import BlogCover from "@/components/blog/BlogCover";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareButtons from "@/components/blog/ShareButtons";
import TableOfContents from "@/components/blog/TableOfContents";
import JsonLd from "@/components/JsonLd";
import { Skyline } from "@/components/ui";
import { type Block, blogs, formatDate, getPost, headings, readingTime, slugify } from "@/lib/blogs";
import { site } from "@/lib/data";
import { absUrl, breadcrumbJsonLd, ogImage, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: site.name,
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.date,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.metaDescription, images: [ogImage.url] },
  };
}

/** Turns markdown-style [text](/path/) inside article text into internal links. */
function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-medium text-brand-blue underline decoration-brand-blue/30 underline-offset-4 hover:decoration-brand-blue">
        {m[1]}
      </Link>,
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugify(block.text)} className="mt-12 mb-4 scroll-mt-28 text-2xl font-bold text-navy-900 md:text-[1.7rem]">
          {block.text}
        </h2>
      );
    case "p":
      return <p className="mb-5 text-[1.05rem] leading-8 text-slate-600">{renderInline(block.text)}</p>;
    case "ul":
      return (
        <ul className="mb-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1.05rem] leading-7 text-slate-600">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-green" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 space-y-3 rounded-2xl bg-slate-50 p-6">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4 text-[1.05rem] leading-7 text-slate-600">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote className="relative my-10 rounded-2xl bg-gradient-to-br from-navy-900 to-brand-blue p-8 text-white shadow-xl">
          <Quote className="mb-3 h-8 w-8 text-brand-lime" />
          <p className="text-xl leading-relaxed font-medium italic">{block.text}</p>
        </blockquote>
      );
    case "cta":
      return (
        <aside className="my-10 flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 p-6 ring-1 ring-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p className="leading-7 text-navy-900">{renderInline(block.text)}</p>
          <Link
            href={block.href}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 sm:self-center"
          >
            {block.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      );
    case "callout":
      return (
        <aside className="my-8 flex gap-4 rounded-2xl border-l-4 border-brand-green bg-green-50 p-6">
          <Lightbulb className="mt-0.5 h-6 w-6 shrink-0 text-brand-green" />
          <div>
            <p className="font-semibold text-navy-900">{block.title}</p>
            <p className="mt-1 leading-7 text-slate-600">{renderInline(block.text)}</p>
          </div>
        </aside>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const url = absUrl(`/blog/${post.slug}`);
  const toc = headings(post);
  const minutes = readingTime(post);
  const index = blogs.findIndex((b) => b.slug === post.slug);
  const newer = blogs[index - 1];
  const older = blogs[index + 1];
  // Related = most shared tags (+ same category bonus), newest first on ties.
  const related = blogs
    .filter((b) => b.slug !== post.slug)
    .map((b) => ({
      b,
      score: b.tags.filter((t) => post.tags.includes(t)).length + (b.category === post.category ? 2 : 0),
    }))
    .sort((x, y) => y.score - x.score || y.b.date.localeCompare(x.b.date))
    .slice(0, 3)
    .map((x) => x.b);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      articleSection: post.category,
      keywords: post.tags.join(", "),
      wordCount: minutes * 200,
      mainEntityOfPage: url,
      image: `${siteUrl}${ogImage.url}`,
      author: { "@type": "Organization", name: post.author, url: siteUrl },
      publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png` } },
    },
    breadcrumbJsonLd([
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ReadingProgress targetId="article-body" />

      {/* Article header */}
      <header className="relative overflow-hidden bg-hero pt-12 pb-32 text-white">
        <div className="absolute inset-0 bg-grid" />
        <Skyline className="absolute inset-x-0 bottom-0 h-24 w-full text-white/[0.05]" />
        <div className="relative mx-auto max-w-4xl px-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-blue-100/70">
            <Link href="/" className="hover:text-brand-lime">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/blog" className="hover:text-brand-lime">
              Blog
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-brand-lime">{post.category}</span>
          </nav>

          <span className="mt-8 inline-block rounded-full bg-brand-lime px-3 py-1 text-xs font-bold tracking-wider text-navy-950 uppercase">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl leading-tight font-extrabold md:text-5xl md:leading-tight">{post.title}</h1>
          <p className="mt-5 text-lg text-blue-100/85">{post.excerpt}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-blue-100/80">
            <span className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white ring-2 ring-white/20">
                MEP
              </span>
              <span className="font-medium text-white">{post.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {minutes} min read
            </span>
          </div>
        </div>
      </header>

      <div className="relative mx-auto -mt-20 max-w-6xl px-4">
        <BlogCover category={post.category} size="lg" className="h-56 rounded-3xl shadow-2xl md:h-80" />
      </div>

      {/* Body + sidebar */}
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article id="article-body" className="min-w-0">
          {/* Mobile TOC */}
          <details className="mb-8 rounded-2xl border border-slate-200 p-5 lg:hidden">
            <summary className="cursor-pointer font-semibold text-navy-900">On this page</summary>
            <ol className="mt-4 space-y-2">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-sm text-slate-600 hover:text-brand-blue">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {post.content.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}

          {/* Tags + share */}
          <div className="mt-12 flex flex-col gap-6 border-t border-slate-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="h-4 w-4 text-slate-400" />
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-brand-blue">
                  {t}
                </span>
              ))}
            </div>
            <ShareButtons url={url} title={post.title} compact />
          </div>

          {/* Author box */}
          <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-slate-50 p-6 sm:flex-row sm:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-bold text-white">
              MEP
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-brand-teal uppercase">Written by</p>
              <p className="text-lg font-bold text-navy-900">{post.author}</p>
              <p className="mt-1 text-sm text-slate-500">
                The Technical Committee curates MEP Society&apos;s seminars, trainings and publications, sharing practical
                knowledge from practising engineers across HVAC, electrical and plumbing disciplines.
              </p>
            </div>
          </div>

          {/* Prev / next */}
          <nav aria-label="More articles" className="mt-10 grid gap-4 sm:grid-cols-2">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="group rounded-2xl border border-slate-200 p-5 transition hover:border-brand-blue hover:shadow-lg">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 uppercase">
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous article
                </span>
                <span className="mt-2 block font-semibold text-navy-900 group-hover:text-brand-blue">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link href={`/blog/${newer.slug}`} className="group rounded-2xl border border-slate-200 p-5 text-right transition hover:border-brand-blue hover:shadow-lg">
                <span className="flex items-center justify-end gap-1 text-xs font-semibold text-slate-400 uppercase">
                  Next article <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-2 block font-semibold text-navy-900 group-hover:text-brand-blue">{newer.title}</span>
              </Link>
            )}
          </nav>
        </article>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-8">
            <TableOfContents items={toc} />
            <div>
              <p className="mb-3 text-sm font-semibold text-navy-900">Share this article</p>
              <ShareButtons url={url} title={post.title} compact />
            </div>
            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <p className="text-lg font-bold">Join MEP Society</p>
              <p className="mt-2 text-sm text-blue-100/80">Trainings, CPD certificates and a network of 1,500+ engineers.</p>
              <Link
                href="/membership"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold"
              >
                Become a Member <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-brand-teal uppercase">Keep Reading</p>
                <h2 className="mt-2 text-3xl font-bold text-navy-900">Related Articles</h2>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:gap-3">
                View all articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
