"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { Img } from "@/content/projects";
import { Icon } from "../Icons";
import { Reveal } from "../Reveal";

/** A row of images (e.g. personas). Each one opens full size in a modal viewer; ← → step through, Esc closes. */
export function Gallery({ images }: { images: Img[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: number) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length));
  const current = open === null ? null : images[open];

  // One portrait image among landscape ones: stack the landscape ones on the left and set the portrait beside them.
  // Column widths follow the images' ratios so both columns end up about the same height.
  const portraits = images.filter((im) => im.h > im.w);
  const stack = images.length > 2 && portraits.length === 1;
  const ratio = (im: Img) => im.h / im.w;
  const style = stack
    ? ({
        "--stack-left": `${ratio(portraits[0])}fr`,
        "--stack-right": `${images.filter((im) => im !== portraits[0]).reduce((s, im) => s + ratio(im), 0)}fr`,
        "--stack-rows": images.length - 1,
      } as React.CSSProperties)
    : ({ "--cols": images.length } as React.CSSProperties);

  return (
    <>
      <div className={`figs gallery${stack ? " gallery-stack" : ""}`} style={style}>
        {images.map((im, i) => (
          <Reveal key={im.src} delay={i * 0.06} className={`fig gallery-item${stack && im === portraits[0] ? " gallery-tall" : ""}`}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`View full size: ${im.alt}`} data-cursor-label="View full size">
              <img src={im.src} alt="" width={im.w} height={im.h} loading="lazy" decoding="async" />
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={ref}
        className="viewer"
        aria-label={current ? current.alt : "Image viewer"}
        data-lenis-prevent
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the backdrop (the dialog itself, not its content) closes the viewer.
          if (e.target === e.currentTarget) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <figure>
            <img src={current.src} alt={current.alt} width={current.w} height={current.h} />
            {images.length > 1 && <figcaption>{(open ?? 0) + 1} / {images.length}</figcaption>}
          </figure>
        )}
        <div className="viewer-controls">
          {images.length > 1 && (
            <>
              <button type="button" className="glass" onClick={() => step(-1)} aria-label="Previous image"><Icon name="back" /></button>
              <button type="button" className="glass" onClick={() => step(1)} aria-label="Next image"><Icon name="next" /></button>
            </>
          )}
          <button type="button" className="glass" onClick={() => setOpen(null)} aria-label="Close" autoFocus><Icon name="close" /></button>
        </div>
      </dialog>
    </>
  );
}
