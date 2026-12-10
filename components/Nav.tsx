"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { navTabs, groupOf, contact, type TabGroup } from "@/content/site";
import { Icon, type IconName } from "./Icons";
import { ThemeSwitch } from "./ThemeSwitch";
import { useUI, useScrollToSection } from "./Providers";
import { featuredProjects, projects } from "@/content/projects";

const icons: Record<TabGroup, IconName> = { home: "home", work: "work", play: "play", about: "about" };

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { section, setContactOpen } = useUI();
  const scrollTo = useScrollToSection();

  // On a case study or /work/ the Work tab is current. Back returns to the project's section on the home page,
  // or to /work/ for projects that aren't featured there.
  const slug = projects.find((p) => pathname.startsWith(`/${p.slug}/`) || pathname === `/${p.slug}`)?.slug;
  const homeIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const onWork = pathname.startsWith("/work");
  const current: TabGroup | null = isHome ? groupOf(section) : slug || onWork ? "work" : null;
  const backHref = homeIndex >= 0 ? `/#work-${homeIndex + 1}` : slug ? "/work/" : "/";

  return (
    <header className="nav">
      <div className="nav-left">
        {!isHome && (
          <Link className="back glass" href={backHref} aria-label="Back to all work">
            <Icon name="back" />
          </Link>
        )}
        <nav className="tabs glass" aria-label="Sections">
          {navTabs.map((t) => {
            const group = groupOf(t.id);
            const on = current === group;
            return (
              <Link
                key={t.id}
                className="tab"
                href={`/#${t.id}`}
                aria-current={on ? "true" : undefined}
                aria-keyshortcuts={t.key.toUpperCase()}
                onClick={(e) => {
                  if (!isHome) return; // let Next navigate to /#id
                  e.preventDefault();
                  scrollTo(t.id);
                }}
              >
                {on && <motion.span layoutId="tab-lens" className="tab-lens" aria-hidden="true" transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} />}
                <span className="kbd" aria-hidden="true">{t.key.toUpperCase()}</span>
                <Icon name={icons[group]} className="tab-icon icon" />
                <span className="tab-label-long">{t.label}</span>
                <span className="tab-label-short">{t.label}</span>
              </Link>
            );
          })}
        </nav>
        <Link className="brand-mobile glass" href="/#home">Rafi Favian</Link>
      </div>
      <div className="nav-actions">
        <ThemeSwitch />
        <button className="btn btn-glass glass" type="button" aria-haspopup="dialog" aria-keyshortcuts="C" onClick={() => setContactOpen((o) => !o)}>
          <Icon name="mail" />
          Contact
        </button>
        <a className="btn btn-prominent" href={contact.resume} target="_blank" rel="noopener">
          <Icon name="doc" />
          Resume
        </a>
      </div>
    </header>
  );
}
