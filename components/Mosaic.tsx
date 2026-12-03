"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { heroTiles } from "@/content/site";
import { useMedia } from "@/lib/useMedia";

/**
 * Hero tiles. On a fine pointer you can drag the picture inside a tile; it rubber-bands
 * and springs back on release. A glass lens follows the pointer only while over a tile.
 * Off on touch and under Reduce Motion. A drag never counts as a click on the tile link.
 */
export function Mosaic() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const canDrag = fine && !reduce;

  const [lens, setLens] = useState<"off" | "on" | "grab">("off");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });
  const dragged = useRef(false);

  return (
    <>
      <div
        className="mosaic"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
      >
        {heroTiles.map((t, i) => (
          <TileLink
            key={t.label}
            index={i}
            tile={t}
            canDrag={canDrag}
            onEnter={() => canDrag && setLens("on")}
            onLeave={() => setLens((l) => (l === "grab" ? l : "off"))}
            onDragStart={() => {
              dragged.current = true;
              setLens("grab");
            }}
            onDragEnd={() => setLens("on")}
            consumeDrag={() => {
              const d = dragged.current;
              dragged.current = false;
              return d;
            }}
          />
        ))}
      </div>
      {canDrag && (
        <motion.div
          className={`lens glass${lens === "grab" ? " grab" : ""}`}
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          animate={{ opacity: lens === "off" ? 0 : 1, scale: lens === "off" ? 0.6 : lens === "grab" ? 1.5 : 1 }}
          transition={{ type: "spring", bounce: 0.25, duration: 0.35 }}
        >
          <span className="lens-tip">Drag me around</span>
        </motion.div>
      )}
    </>
  );
}

type TileProps = {
  index: number;
  tile: (typeof heroTiles)[number];
  canDrag: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
  consumeDrag: () => boolean;
};

function TileLink({ index, tile, canDrag, onEnter, onLeave, onDragStart, onDragEnd, consumeDrag }: TileProps) {
  return (
    <motion.div
      className={`tile s${tile.span}${canDrag ? " can-drag" : ""}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.05 }}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      <Link
        href={tile.href}
        aria-label={tile.label}
        draggable={false}
        style={{ position: "absolute", inset: 0, display: "block" }}
        onClick={(e) => {
          if (consumeDrag()) e.preventDefault();
        }}
      >
        <motion.div
          className="pan"
          drag={canDrag}
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          dragElastic={0.35}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`shot ${tile.look}`} src={tile.src} alt="" draggable={false} />
        </motion.div>
        <span className="tile-name" aria-hidden="true">{tile.label}</span>
      </Link>
    </motion.div>
  );
}
