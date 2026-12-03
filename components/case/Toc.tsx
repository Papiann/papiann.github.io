"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

/** Sticky "On this page" list; highlights the section being read. */
export function Toc({ items }: { items: { id: string; title: string; num: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id);
  const lenis = useLenis();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setCurrent(en.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <aside className="toc">
      <nav aria-label="On this page">
        <p>On this page</p>
        <ol>
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={current === it.id ? "location" : undefined}
                onClick={(e) => {
                  const el = document.getElementById(it.id);
                  if (!el) return;
                  e.preventDefault();
                  if (lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) lenis.scrollTo(el, { offset: -100, duration: 1 });
                  else el.scrollIntoView();
                  history.replaceState(null, "", `#${it.id}`);
                }}
              >
                <span className="toc-num" aria-hidden="true">{it.num}</span>
                {it.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
