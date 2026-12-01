"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

/** Sticky "On this page" list that highlights the section currently being read. */
export default function TableOfContents({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Table of contents">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-900">
        <List className="h-4 w-4 text-brand-teal" /> On this page
      </p>
      <ol className="space-y-1 border-l-2 border-slate-100">
        {items.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm leading-snug transition ${
                active === id
                  ? "border-brand-green font-medium text-brand-blue"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-navy-900"
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
