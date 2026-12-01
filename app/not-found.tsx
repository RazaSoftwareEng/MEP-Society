import type { Metadata } from "next";
import { ButtonLink, Skyline } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-hero py-32 text-center text-white">
      <div className="absolute inset-0 bg-grid" />
      <Skyline className="absolute inset-x-0 bottom-0 h-28 w-full text-white/[0.05]" />
      <div className="relative mx-auto max-w-xl px-4">
        <p className="bg-gradient-to-r from-brand-sky to-brand-lime bg-clip-text text-8xl font-extrabold text-transparent">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-blue-100/80">The page you are looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex justify-center gap-4">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
