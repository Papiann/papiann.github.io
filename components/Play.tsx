"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { playItems } from "@/content/site";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function Play() {
  const car = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const c = car.current;
    if (!c) return;
    setAtStart(c.scrollLeft < 8);
    setAtEnd(c.scrollLeft + c.clientWidth > c.scrollWidth - 8);
  }, []);
  useEffect(() => {
    sync();
    addEventListener("resize", sync);
    return () => removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const c = car.current;
    if (c) c.scrollBy({ left: dir * c.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section className="section play" id="play" data-section aria-labelledby="play-title">
      <div className="wrap">
        <Reveal className="head">
          <div>
            <h2 id="play-title">Play</h2>
            <p>Visual design for communities and startups, plus the photographs I take when I’m not designing.</p>
          </div>
          <div className="car-ctrl">
            <button className="round glass" type="button" aria-label="Previous" disabled={atStart} onClick={() => go(-1)}>
              <Icon name="back" />
            </button>
            <button className="round glass" type="button" aria-label="Next" disabled={atEnd} onClick={() => go(1)}>
              <Icon name="next" />
            </button>
          </div>
        </Reveal>
        <div
          ref={car}
          className="carousel"
          tabIndex={0}
          role="region"
          aria-label="Side projects and photography"
          data-lenis-prevent-wheel-horizontal
          onScroll={sync}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
          }}
        >
          {playItems.map((it, i) => (
            <Reveal as="figure" className="card" key={it.src} delay={Math.min(i, 4) * 0.05}>
              <img src={it.src} width={it.w} height={it.h} style={{ aspectRatio: `${it.w}/${it.h}` }} alt={`${it.title} – ${it.caption}`} loading="lazy" decoding="async" />
              <figcaption><b>{it.title}</b><span>{it.caption}</span></figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
