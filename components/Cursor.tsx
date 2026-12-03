"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMedia } from "@/lib/useMedia";

/**
 * An iPadOS-style pointer (fine pointers only; off under Reduce Motion and while a modal dialog is open).
 *   default  – small translucent circle that follows the mouse
 *   morph    – over a small control it snaps to the control's shape as a soft highlight, with a little parallax
 *   hover    – over a large link/button (cards, photos) it grows into a softer circle, with data-cursor-label as a tip
 *   beam     – over running text it becomes a thin I-beam sized to the text
 *   drag     – over [data-cursor="drag"] it becomes a glass lens with a label (data-cursor-label)
 * While dnd-kit is dragging, <html data-dragging> makes the lens grow.
 */
type Mode = "default" | "morph" | "hover" | "beam" | "drag";

const INTERACTIVE = 'a, button, [role="switch"], [role="button"], summary, label, select, [data-cursor]';
const TEXT = "p, h1, h2, h3, li, dd, dt, blockquote, figcaption, b, mark";

const spring = { stiffness: 520, damping: 38, mass: 0.6 };
const follow = { stiffness: 1400, damping: 80, mass: 0.25 };

export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduce;

  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [suspended, setSuspended] = useState(false);

  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const w = useMotionValue(18);
  const h = useMotionValue(18);
  const r = useMotionValue(9);
  const x = useSpring(cx, follow);
  const y = useSpring(cy, follow);
  const sw = useSpring(w, spring);
  const sh = useSpring(h, spring);
  const sr = useSpring(r, spring);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    let px = -100;
    let py = -100;

    const size = (W: number, H: number, R: number) => {
      w.set(W);
      h.set(H);
      r.set(R);
    };

    const update = () => {
      // A modal <dialog> sits in the top layer, above this element: fall back to the system cursor.
      const dialogOpen = !!document.querySelector("dialog[open]");
      setSuspended(dialogOpen);
      root.classList.toggle("has-cursor", !dialogOpen);
      if (dialogOpen) return;

      const el = document.elementFromPoint(px, py) as HTMLElement | null;
      const hit = el?.closest<HTMLElement>(INTERACTIVE);
      const dragging = root.dataset.dragging === "true";

      if (dragging || hit?.dataset.cursor === "drag") {
        setMode("drag");
        setLabel(hit?.dataset.cursorLabel ?? "");
        const d = dragging ? 72 : 48;
        size(d, d, d / 2);
        cx.set(px);
        cy.set(py);
        return;
      }
      if (hit) {
        const b = hit.getBoundingClientRect();
        if (b.width <= 480 && b.height <= 80) {
          // Snap to the control, keep a little parallax toward the pointer.
          setMode("morph");
          const pad = 4;
          const br = parseFloat(getComputedStyle(hit).borderTopLeftRadius) || 10;
          size(b.width + pad * 2, b.height + pad * 2, Math.min(br + pad, (b.height + pad * 2) / 2));
          cx.set(b.left + b.width / 2 + (px - (b.left + b.width / 2)) * 0.12);
          cy.set(b.top + b.height / 2 + (py - (b.top + b.height / 2)) * 0.12);
          return;
        }
        setMode("hover");
        setLabel(hit.dataset.cursorLabel ?? "");
        size(44, 44, 22);
        cx.set(px);
        cy.set(py);
        return;
      }
      const text = el?.closest<HTMLElement>(TEXT);
      if (text) {
        setMode("beam");
        const fs = parseFloat(getComputedStyle(el!).fontSize) || 17;
        size(2.5, Math.max(16, Math.min(fs * 1.2, 72)), 1.25);
        cx.set(px);
        cy.set(py);
        return;
      }
      setMode("default");
      size(18, 18, 9);
      cx.set(px);
      cy.set(py);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      setVisible(true);
      update();
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    // Content can move under a still pointer (smooth scroll, layout animation): re-check.
    const onScroll = () => px >= 0 && update();

    root.classList.add("has-cursor");
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    const mo = new MutationObserver(() => px >= 0 && update());
    mo.observe(root, { attributes: true, attributeFilter: ["data-dragging"] });
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

    return () => {
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
      mo.disconnect();
    };
  }, [enabled, cx, cy, w, h, r]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`cursor cursor-${mode}${mode === "drag" ? " glass" : ""}`}
      aria-hidden="true"
      style={{ x, y, width: sw, height: sh, borderRadius: sr }}
      animate={{ opacity: visible && !suspended ? 1 : 0, scale: pressed ? 0.86 : 1 }}
      transition={{ type: "spring", stiffness: 600, damping: 35 }}
    >
      {(mode === "drag" || mode === "hover") && label && <span className="cursor-tip">{label}</span>}
    </motion.div>
  );
}
