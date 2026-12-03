"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable";
import { heroTiles, type Tile } from "@/content/site";
import { useMedia } from "@/lib/useMedia";

const byId = new Map(heroTiles.map((t) => [t.id, t]));
const label = (id: unknown) => byId.get(String(id))?.label ?? "tile";

const announcements: Announcements = {
  onDragStart: ({ active }) => `Picked up ${label(active.id)}. Use the arrow keys to move it, Space to drop, Escape to cancel.`,
  onDragOver: ({ active, over }) => (over ? `${label(active.id)} moved to ${label(over.id)}’s place.` : undefined),
  onDragEnd: ({ active }) => `${label(active.id)} dropped.`,
  onDragCancel: ({ active }) => `Moving ${label(active.id)} cancelled.`,
};

/**
 * Hero mosaic. Visitors can drag tiles to reorder them (mouse: drag; touch: long-press then drag;
 * keyboard: Space to pick up, arrows to move, Space to drop). Other tiles glide into place.
 * A glass lens follows a fine pointer over the tiles. A drag never counts as a click on the tile link.
 */
export function Mosaic() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const [order, setOrder] = useState(() => heroTiles.map((t) => t.id));
  const [active, setActive] = useState<Tile | null>(null);
  const [hover, setHover] = useState(false);
  const justDropped = useRef(0);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space"] },
    }),
  );

  // Lens position (springy follow).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });
  const showLens = fine && !reduce;

  const onStart = ({ active: a }: DragStartEvent) => setActive(byId.get(String(a.id)) ?? null);
  // Reorder live while dragging so the grid reflows under the pointer.
  const onOver = ({ active: a, over }: DragOverEvent) => {
    if (!over || a.id === over.id) return;
    setOrder((o) => arrayMove(o, o.indexOf(String(a.id)), o.indexOf(String(over.id))));
  };
  const onEnd = (_: DragEndEvent) => {
    setActive(null);
    justDropped.current = performance.now();
  };

  return (
    <>
      <div
        className="mosaic-wrap"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        // Swallow the click that can follow a drop.
        onClickCapture={(e) => {
          if (performance.now() - justDropped.current < 300) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <DndContext
          id="hero-mosaic"
          sensors={sensors}
          collisionDetection={closestCenter}
          accessibility={{
            announcements,
            screenReaderInstructions: { draggable: "To reorder, press Space, move with the arrow keys, then press Space again. Press Enter to open." },
          }}
          onDragStart={onStart}
          onDragOver={onOver}
          onDragEnd={onEnd}
          onDragCancel={() => setActive(null)}
        >
          {/* No sorting transforms: the order state changes live and Motion animates the reflow. */}
          <SortableContext items={order} strategy={() => null}>
            <div className="mosaic">
              {order.map((id, i) => (
                <SortableTile key={id} tile={byId.get(id)!} index={i} reduce={reduce} />
              ))}
            </div>
          </SortableContext>
          <DragOverlay dropAnimation={reduce ? null : { duration: 280, easing: "cubic-bezier(.32,.72,0,1)" }}>
            {active ? <TileFace tile={active} lifted /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      {showLens && (
        <motion.div
          className={`lens glass${active ? " grab" : ""}`}
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          animate={{ opacity: hover || active ? 1 : 0, scale: active ? 1.5 : hover ? 1 : 0.6 }}
          transition={{ type: "spring", bounce: 0.25, duration: 0.35 }}
        >
          <span className="lens-tip">Drag to reorder</span>
        </motion.div>
      )}
    </>
  );
}

function SortableTile({ tile, index, reduce }: { tile: Tile; index: number; reduce: boolean }) {
  const { setNodeRef, attributes, listeners, isDragging } = useSortable({ id: tile.id });
  // The link itself is the drag handle, so it keeps its link role (dnd-kit would add role="button").
  const { role: _role, ...dragAttrs } = attributes;

  return (
    <motion.div
      ref={setNodeRef}
      layout={!reduce}
      className={`tile${tile.wide ? " wide" : ""}${isDragging ? " is-placeholder" : ""}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        opacity: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.05 },
        y: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + index * 0.05 },
        layout: { type: "spring", bounce: 0.2, duration: 0.5 },
      }}
    >
      <Link
        href={tile.href}
        className="tile-link"
        aria-label={tile.label}
        draggable={false}
        {...dragAttrs}
        {...listeners}
      >
        <TileFace tile={tile} />
      </Link>
    </motion.div>
  );
}

function TileFace({ tile, lifted = false }: { tile: Tile; lifted?: boolean }) {
  return (
    <span className={`tile-face${lifted ? " lifted" : ""}${tile.wide ? " wide" : ""}`}>
      <img className={`shot ${tile.look}`} src={tile.src} alt="" draggable={false} />
      <span className="tile-name" aria-hidden="true">{tile.label}</span>
    </span>
  );
}
