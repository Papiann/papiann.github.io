/* eslint-disable @next/next/no-img-element */
import type { Img } from "@/content/projects";
import { Reveal } from "../Reveal";

// Phone screens are about twice as tall as wide; anything squarer (a poster, a palette) is laid out as a figure.
const isPortrait = (im: Img) => im.h > im.w * 1.5;
const isTall = (im: Img) => im.h > im.w;

/** Lays out a section's images by shape: landscape ones stack (two become a pair), portrait ones line up as phone screens. */
export function Figures({ images, contain }: { images: Img[]; contain: boolean }) {
  // Labelled screens (two or more) form a two-column grid after the other figures.
  const labelled = images.filter((i) => !isPortrait(i) && i.label && !isTall(i));
  const grid = labelled.length >= 2 ? labelled : [];
  // With a grid, one squarish figure (e.g. a colour palette) joins it on the left, spanning two rows.
  const lead = grid.length >= 2 ? images.find((i) => !isPortrait(i) && isTall(i)) : undefined;
  const land = images.filter((i) => !isPortrait(i) && !grid.includes(i) && i !== lead);
  const tall = images.filter(isPortrait);
  const pic = (im: Img) => <img key={im.src} src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" decoding="async" />;
  // Labelled figures (device mockups) sit zoomed out, with their name in a pill at the bottom-left.
  const cls = (im: Img) => `fig${contain ? " contain" : ""}${isTall(im) ? " fig-tall" : ""}${im.label ? " fig-labelled" : ""}`;
  const body = (im: Img) => (im.label ? <>{pic(im)}<span className="fig-label">{im.label}</span></> : pic(im));

  return (
    <div className="figs">
      {land.length === 2 ? (
        <div className="fig-pair">
          {land.map((im, i) => (
            <Reveal key={im.src} delay={i * 0.06} className={cls(im)}>{body(im)}</Reveal>
          ))}
        </div>
      ) : (
        land.map((im) => (
          <Reveal key={im.src} className={cls(im)}>{body(im)}</Reveal>
        ))
      )}
      {grid.length > 0 && (
        <div className="fig-grid">
          {lead && <Reveal key={lead.src} className={`${cls(lead)} fig-span`}>{body(lead)}</Reveal>}
          {grid.map((im, i) => (
            <Reveal key={im.src} delay={(i % 2) * 0.06} className={cls(im)}>{body(im)}</Reveal>
          ))}
        </div>
      )}
      {tall.length > 0 && <Reveal className="fig fig-phones">{tall.map(pic)}</Reveal>}
    </div>
  );
}
