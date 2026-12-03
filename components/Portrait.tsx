"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

type Photo = { src: string; alt: string };

/**
 * Two stacked photos. Hover (or keyboard focus) cross-fades to the second; leaving fades back.
 * On touch screens, where there is no hover, a tap toggles between them.
 */
export function Portrait({ first, second }: { first: Photo; second: Photo }) {
  const [tapped, setTapped] = useState(false);
  return (
    <button
      type="button"
      className={`portrait${tapped ? " is-swapped" : ""}`}
      aria-label={`${first.alt}. Show the other photo: ${second.alt}`}
      aria-pressed={tapped}
      onClick={(e) => {
        // Mouse users already swap on hover; the tap toggle is for touch.
        if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
        setTapped((t) => !t);
      }}
    >
      <img className="portrait-a" src={first.src} alt="" width={768} height={1024} loading="lazy" decoding="async" />
      <img className="portrait-b" src={second.src} alt="" width={768} height={1024} loading="lazy" decoding="async" />
    </button>
  );
}
