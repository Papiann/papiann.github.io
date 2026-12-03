"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { navTabs } from "@/content/site";
import { useMedia } from "@/lib/useMedia";

type UI = {
  /** id of the home-page section in view ("home", "work-3", …) */
  section: string;
  setSection: (id: string) => void;
  contactOpen: boolean;
  setContactOpen: (open: boolean | ((o: boolean) => boolean)) => void;
};
const UIContext = createContext<UI | null>(null);
export const useUI = () => {
  const ui = useContext(UIContext);
  if (!ui) throw new Error("useUI must be used inside <Providers>");
  return ui;
};

/** Scroll to a section on the home page, honouring Reduce Motion. */
export function useScrollToSection() {
  const lenis = useLenis();
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis && !reduce) lenis.scrollTo(el, { duration: 1.1 });
      else el.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    },
    [lenis, reduce],
  );
}

export function Providers({ children }: { children: ReactNode }) {
  const [section, setSection] = useState("home");
  const [contactOpen, setContactOpen] = useState(false);
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const ui = useMemo(() => ({ section, setSection, contactOpen, setContactOpen }), [section, contactOpen]);

  return (
    <UIContext.Provider value={ui}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}>
        <ReactLenis root options={{ smoothWheel: !reduce, lerp: 0.12, anchors: { duration: 1.1 }, autoRaf: true }}>
          <Behaviours />
          {children}
        </ReactLenis>
      </MotionConfig>
    </UIContext.Provider>
  );
}

/** Page-wide behaviours that render nothing. */
function Behaviours() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const { setContactOpen } = useUI();
  const scrollTo = useScrollToSection();

  // New page without a hash → start at the top (Lenis keeps its own target otherwise).
  useEffect(() => {
    if (!location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

  // Keyboard shortcuts: H W P A jump to sections, C opens Contact.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable], dialog[open]")) return;
      const k = e.key.toLowerCase();
      const tab = navTabs.find((x) => x.key === k);
      if (tab) {
        e.preventDefault();
        if (pathname === "/") scrollTo(tab.id);
        else router.push(`/#${tab.id}`);
      }
      if (k === "c") {
        e.preventDefault();
        setContactOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pathname, router, scrollTo, setContactOpen]);

  // Glass specular highlight follows the pointer (fine pointers only).
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const g = (e.target as Element).closest?.<HTMLElement>(".glass");
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
      g.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
