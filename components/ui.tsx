import Link from "next/link";
import { site } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-12 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`mb-2 text-sm font-semibold tracking-[0.2em] uppercase ${light ? "text-brand-lime" : "text-brand-teal"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-bold md:text-4xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      <div className={`mt-4 h-1 w-20 rounded-full bg-brand-gradient ${align === "center" ? "mx-auto" : ""}`} />
      {subtitle && <p className={`mt-4 ${light ? "text-blue-100/80" : "text-slate-500"}`}>{subtitle}</p>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "light";
}) {
  const styles = {
    primary: "bg-brand-gradient text-white shadow-lg shadow-blue-900/20 hover:brightness-110",
    outline: "border-2 border-white/80 text-white hover:bg-white hover:text-navy-900",
    light: "bg-white text-navy-900 hover:bg-blue-50",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles}`}
    >
      {children}
    </Link>
  );
}

export function PageHeader({ title, crumb, path }: { title: string; crumb: string; path: string }) {
  return (
    <section className="relative overflow-hidden bg-hero py-20 text-center text-white">
      <JsonLd data={breadcrumbJsonLd([{ name: crumb, path }])} />
      <div className="absolute inset-0 bg-grid opacity-60" />
      <Skyline className="absolute inset-x-0 bottom-0 h-24 w-full text-white/[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-3 text-sm text-blue-100/80">
          <Link href="/" className="hover:text-brand-lime">
            Home
          </Link>{" "}
          / <span className="text-brand-lime" aria-current="page">{crumb}</span>
        </nav>
      </div>
    </section>
  );
}

/** Decorative city skyline silhouette echoing the logo artwork. */
export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className={className} fill="currentColor" aria-hidden>
      <path d="M0 160V118h40v-30h18v-24h10v24h22v42h30V70h46v90h20V96h28v-22h12v22h20v64h24V40h52v120h18V58h36v102h26V88h40v72h22V24h60v136h18V66h44v94h30V100h24V78h40v82h20V52h56v108h22V92h30v-20h14v20h26v68h24V64h48v96h28V110h32V84h36v76h40V100h28v60z" />
    </svg>
  );
}

const socialPaths: Record<string, string> = {
  facebook:
    "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8.4v3.3h2.5v8.5H14v-8.5h2.5l.4-3.3z",
  linkedin:
    "M6.9 8.9H3.6V20h3.3zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M20.4 13.7c0-3-.6-5.1-4-5.1-1.6 0-2.7.9-3.2 1.7V8.9H10V20h3.3v-5.5c0-1.4.3-2.8 2-2.8s1.8 1.6 1.8 2.9V20h3.3z",
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8M10 15V9l5.2 3z",
  // Instagram is drawn with strokes (see SocialIcons) so the camera outline and lens stay hollow.
  instagram: "",
};

export function SocialIcons({ className = "", size = "h-10 w-10" }: { className?: string; size?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {Object.entries(site.socials).map(([name, href]) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className={`${size} flex items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-green`}
        >
          {name === "instagram" ? (
            <svg
              viewBox="0 0 24 24"
              className="h-1/2 w-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="currentColor">
              <path d={socialPaths[name]} />
            </svg>
          )}
        </a>
      ))}
    </div>
  );
}

export function Avatar({ label, className = "" }: { label: string; className?: string }) {
  const initials = label
    .replace(/^Engr\.\s*/, "")
    .split(/[\s-]+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join("");
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br from-navy-900 via-brand-blue to-brand-green font-bold text-white ${className}`}
    >
      {initials}
    </div>
  );
}
