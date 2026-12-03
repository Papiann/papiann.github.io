"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { animate, motion, useMotionValue, type MotionValue } from "motion/react";

type Photo = { src: string; alt: string };
type Card = { y: MotionValue<string>; rotate: MotionValue<number>; scale: MotionValue<number> };

/** Resting pose of the card behind: directly under the front card and a little smaller, so it never shows. */
const BACK = { y: "0%", rotate: 0, scale: 0.94 };
const FRONT = { y: "0%", rotate: 0, scale: 1 };
const DURATION = 1;
/** Outgoing card: glides out (ease-out), then settles back behind (ease-in-out) — no hard stop at the apex. */
const swing = { duration: DURATION, times: [0, 0.42, 1], ease: [[0.25, 0.8, 0.35, 1], [0.6, 0, 0.3, 1]] as [number, number, number, number][] };
/** Incoming card: rises to the front smoothly while the other swings. */
const rise = { duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

/**
 * A two-card photo stack. Hovering shuffles it: the front card is pushed the way the pointer is moving
 * (entering from the top pushes it down, from the bottom pushes it up), tilts, tucks behind, and the
 * back card comes forward. Leaving shuffles back the same way. Focus and a tap on touch shuffle too.
 */
export function Portrait({ first, second }: { first: Photo; second: Photo }) {
  const ref = useRef<HTMLButtonElement>(null);
  const swapTimer = useRef<number | undefined>(undefined);
  const [front, setFront] = useState<0 | 1>(0);
  const frontRef = useRef<0 | 1>(0);

  const cards: [Card, Card] = [
    { y: useMotionValue(FRONT.y), rotate: useMotionValue(0), scale: useMotionValue(1) },
    { y: useMotionValue(BACK.y), rotate: useMotionValue(0), scale: useMotionValue(BACK.scale) },
  ];

  /** Bring card `to` to the front, pushing the current front card in direction `dir` (1 = down, -1 = up). */
  const shuffle = (to: 0 | 1, dir: 1 | -1) => {
    if (frontRef.current === to) return;
    const out = cards[frontRef.current];
    const inc = cards[to];
    frontRef.current = to;
    window.clearTimeout(swapTimer.current);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      out.y.jump(BACK.y); out.rotate.jump(0); out.scale.jump(BACK.scale);
      inc.y.jump(FRONT.y); inc.rotate.jump(0); inc.scale.jump(1);
      setFront(to);
      return;
    }
    animate(out.y, [out.y.get(), `${dir * 62}%`, BACK.y], swing);
    animate(out.rotate, [out.rotate.get(), dir * -3, 0], swing);
    animate(out.scale, [out.scale.get(), 0.97, BACK.scale], swing);
    animate(inc.y, FRONT.y, rise);
    animate(inc.rotate, 0, rise);
    animate(inc.scale, 1, rise);
    // Swap stacking order at the top of the swing, when the outgoing card is clear of the other.
    swapTimer.current = window.setTimeout(() => setFront(to), DURATION * 1000 * 0.42);
  };

  /** Which way the pointer is travelling as it crosses the card's edge: from the top → 1 (down). */
  const enterDir = (clientY: number): 1 | -1 => {
    const r = ref.current!.getBoundingClientRect();
    return clientY < r.top + r.height / 2 ? 1 : -1;
  };

  const photos = [first, second];
  return (
    <button
      ref={ref}
      type="button"
      className="portrait"
      data-cursor-label="Shuffle photos"
      aria-label={`${first.alt}. Shuffle to see: ${second.alt}`}
      aria-pressed={front === 1}
      onPointerEnter={(e) => e.pointerType === "mouse" && shuffle(1, enterDir(e.clientY))}
      // Leaving through the bottom means the pointer moves down, so push down; through the top, push up.
      onPointerLeave={(e) => e.pointerType === "mouse" && shuffle(0, (-enterDir(e.clientY)) as 1 | -1)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && shuffle(1, -1)}
      onBlur={() => shuffle(0, 1)}
      onClick={(e) => {
        // Mouse users shuffle on hover; the tap toggle is for touch and pen.
        if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
        shuffle(frontRef.current === 0 ? 1 : 0, -1);
      }}
    >
      {photos.map((ph, i) => (
        <motion.span
          key={ph.src}
          className="portrait-card"
          style={{ y: cards[i].y, rotate: cards[i].rotate, scale: cards[i].scale, zIndex: front === i ? 2 : 1 }}
        >
          <img src={ph.src} alt="" width={768} height={1024} loading="lazy" decoding="async" draggable={false} />
        </motion.span>
      ))}
    </button>
  );
}
