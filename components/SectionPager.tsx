"use client";

import { useEffect } from "react";
import { projects } from "@/content/projects";
import { useUI, useScrollToSection } from "./Providers";

const pages = [
  { id: "home", label: "Intro" },
  ...projects.map((p, i) => ({ id: `work-${i + 1}`, label: p.title })),
  { id: "play", label: "Play" },
  { id: "about", label: "About" },
];

/** Watches [data-section] elements, reports the one in view, and draws the right-edge pager. */
export function SectionPager() {
  const { section, setSection } = useUI();
  const scrollTo = useScrollToSection();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setSection(en.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-section]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setSection]);

  return (
    <nav className="pager glass" aria-label="Jump to">
      {pages.map((p) => (
        <a
          key={p.id}
          href={`#${p.id}`}
          aria-label={p.label}
          title={p.label}
          aria-current={section === p.id ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault();
            scrollTo(p.id);
          }}
        >
          <span />
        </a>
      ))}
    </nav>
  );
}
