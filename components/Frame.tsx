/* eslint-disable @next/next/no-img-element -- static export: images are pre-optimised, plain <img> is intended */
import type { Frame as FrameData } from "@/content/projects";

/** A rounded media frame (content layer, opaque). */
export function Frame({ frame, wide = false, eager = false }: { frame: FrameData; wide?: boolean; eager?: boolean }) {
  return (
    <div className={`frame ${frame.kind}${wide ? " wide" : ""}`}>
      {frame.images.map((im) => (
        <img
          key={im.src}
          src={im.src}
          alt={im.alt}
          width={im.w}
          height={im.h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}
