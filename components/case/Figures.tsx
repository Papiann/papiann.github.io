/* eslint-disable @next/next/no-img-element */
import type { Img } from "@/content/projects";
import { Reveal } from "../Reveal";

// Phone screens are about twice as tall as wide; anything squarer (a poster, a palette) is laid out as a figure.
const isPortrait = (im: Img) => im.h > im.w * 1.5;
const isTall = (im: Img) => im.h > im.w;

/** Lays out a section's images by shape: landscape ones stack (two become a pair), portrait ones line up as phone screens. */
export function Figures({ images, contain }: { images: Img[]; contain: boolean }) {
  const land = images.filter((i) => !isPortrait(i));
  const tall = images.filter(isPortrait);
  const pic = (im: Img) => <img key={im.src} src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" decoding="async" />;

  return (
    <div className="figs">
      {land.length === 2 ? (
        <div className="fig-pair">
          {land.map((im, i) => (
            <Reveal key={im.src} delay={i * 0.06} className={`fig${contain ? " contain" : ""}`}>{pic(im)}</Reveal>
          ))}
        </div>
      ) : (
        land.map((im) => (
          <Reveal key={im.src} className={`fig${contain ? " contain" : ""}${isTall(im) ? " fig-tall" : ""}`}>{pic(im)}</Reveal>
        ))
      )}
      {tall.length > 0 && <Reveal className="fig fig-phones">{tall.map(pic)}</Reveal>}
    </div>
  );
}
