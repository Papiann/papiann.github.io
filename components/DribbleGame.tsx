"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A tiny endless runner: a pixel basketball player dribbles along a Jakarta skyline and jumps over
 * cones (and, later, defenders). Space / ↑ / tap or click to start and jump. High score is kept in
 * localStorage. Drawn on a canvas in the current text colour, so it follows light/dark mode.
 * Original sprites — no assets from other games.
 */

const P = 2; // CSS px per sprite pixel
const H = 120; // canvas height (CSS px)
const GROUND = H - 16; // ground line y
const PX = 28; // player x
const GRAVITY = 2300;
const JUMP_V = 560;
const START_SPEED = 300;
const MAX_SPEED = 760;
const HI_KEY = "dribble-hi";

type Sprite = string[];

// Player, 11×15. Right arm reaches down toward the ball.
const RUN: [Sprite, Sprite] = [
  [
    "....###....",
    "....###....",
    "....###....",
    ".....#.....",
    "...#####...",
    "..#.###.#..",
    "..#.###..#.",
    "....###....",
    "....###....",
    "....#.#....",
    "...#...#...",
    "...#...#...",
    "..#.....#..",
    "..#.....#..",
    ".##.....##.",
  ],
  [
    "....###....",
    "....###....",
    "....###....",
    ".....#.....",
    "...#####...",
    "..#.###.#..",
    "..#.###..#.",
    "....###....",
    "....###....",
    "....#.#....",
    "....#.#....",
    "....#..#...",
    "...#...#...",
    "...#....#..",
    "..##....##.",
  ],
];
// Mid-air: knees tucked, ball held high.
const JUMP: Sprite = [
  "....###..#.",
  "....###.#..",
  "....###.#..",
  ".....#.#...",
  "...#####...",
  "..#.###....",
  "..#.###....",
  "....###....",
  "....###....",
  "...#..#....",
  "..#...#....",
  "..#..#.....",
  "...##......",
  "...........",
  "...........",
];
const BALL: Sprite = [".##.", "####", "####", ".##."];
const CONE: Sprite = ["...#...", "...#...", "..###..", "..#.#..", ".#####.", ".#...#.", ".#####.", "#######", "#######"];
const DEFENDER: Sprite = [
  "#.......#",
  "#..###..#",
  ".#.###.#.",
  "..#####..",
  "...###...",
  "...###...",
  "...###...",
  "...###...",
  "...###...",
  "...#.#...",
  "...#.#...",
  "..#...#..",
  "..#...#..",
  "..#...#..",
  ".##...##.",
];
const CLOUD: Sprite = ["....####....", "..##....##..", ".#........#.", "#..........#", "############"];

type Obstacle = { x: number; sprite: Sprite; count: number };

const w = (s: Sprite) => s[0].length * P;
const h = (s: Sprite) => s.length * P;

/** Skyline outline segments (generated once): low-rise blocks, towers, and Monas. */
function makeSkyline(length: number) {
  const parts: { x: number; w: number; h: number; monas?: boolean }[] = [];
  let x = 0;
  let i = 0;
  while (x < length) {
    if (i % 9 === 4) {
      parts.push({ x, w: 34, h: 66, monas: true });
      x += 34 + 30;
    } else {
      const bw = 18 + ((i * 37) % 40);
      const bh = 14 + ((i * 53) % 46);
      parts.push({ x, w: bw, h: bh });
      x += bw + 10 + ((i * 29) % 46);
    }
    i++;
  }
  return parts;
}

export function DribbleGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const hiRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "running" | "over">("idle");
  const [touch, setTouch] = useState(false);
  const [announce, setAnnounce] = useState("");
  const action = useRef<() => void>(() => {});

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    const SKY_LEN = 1600;
    const sky = makeSkyline(SKY_LEN);
    const pebbles = Array.from({ length: 40 }, (_, i) => ({ x: (i * 97) % SKY_LEN, dy: 4 + ((i * 7) % 7), w: 2 + ((i * 5) % 5) }));
    const clouds = [{ x: 120, y: 18 }, { x: 520, y: 30 }, { x: 900, y: 14 }, { x: 1300, y: 26 }];

    const g = {
      phase: "idle" as "idle" | "running" | "over",
      t: 0,
      speed: START_SPEED,
      score: 0,
      hi: Number(localStorage.getItem(HI_KEY) ?? 0) || 0,
      y: 0, // height above ground
      vy: 0,
      obs: [] as Obstacle[],
      world: 0,
      visible: false,
      raf: 0,
      last: 0,
    };

    const pad = (n: number) => String(Math.floor(n)).padStart(5, "0");
    const paintScore = () => {
      if (scoreRef.current) scoreRef.current.textContent = pad(g.score);
      if (hiRef.current) hiRef.current.textContent = `HI ${pad(g.hi)}`;
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const sprite = (s: Sprite, x: number, bottom: number) => {
      const top = Math.round(bottom - s.length * P);
      const left = Math.round(x);
      for (let r = 0; r < s.length; r++)
        for (let c = 0; c < s[r].length; c++) if (s[r][c] === "#") ctx.fillRect(left + c * P, top + r * P, P, P);
    };

    const draw = () => {
      if (!W) return;
      const fg = getComputedStyle(canvas).color;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;

      // Skyline (parallax) and clouds, faint.
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1;
      const sx = (g.world * 0.25) % SKY_LEN;
      for (const off of [-sx, -sx + SKY_LEN]) {
        ctx.beginPath();
        for (const b of sky) {
          const x0 = Math.round(b.x + off) + 0.5;
          if (x0 > W + 80 || x0 + b.w < -80) continue;
          if (b.monas) {
            // Monas: base platform, slim obelisk, flame.
            const cx = x0 + b.w / 2;
            ctx.moveTo(x0, GROUND); ctx.lineTo(x0, GROUND - 8); ctx.lineTo(x0 + b.w, GROUND - 8); ctx.lineTo(x0 + b.w, GROUND);
            ctx.moveTo(cx - 4, GROUND - 8); ctx.lineTo(cx - 2, GROUND - b.h + 10); ctx.lineTo(cx + 2, GROUND - b.h + 10); ctx.lineTo(cx + 4, GROUND - 8);
            ctx.moveTo(cx - 4, GROUND - b.h + 10); ctx.lineTo(cx + 4, GROUND - b.h + 10);
            ctx.moveTo(cx - 2, GROUND - b.h + 10); ctx.lineTo(cx, GROUND - b.h); ctx.lineTo(cx + 2, GROUND - b.h + 10);
          } else {
            ctx.moveTo(x0, GROUND); ctx.lineTo(x0, GROUND - b.h); ctx.lineTo(x0 + b.w, GROUND - b.h); ctx.lineTo(x0 + b.w, GROUND);
            if (b.h > 40) { ctx.moveTo(x0 + b.w / 2, GROUND - b.h); ctx.lineTo(x0 + b.w / 2, GROUND - b.h - 8); }
          }
        }
        ctx.stroke();
      }
      const cxOff = (g.world * 0.08) % SKY_LEN;
      for (const c of clouds) for (const off of [-cxOff, -cxOff + SKY_LEN]) {
        const x = c.x + off;
        if (x > -40 && x < W + 40) sprite(CLOUD, x, c.y + h(CLOUD));
      }
      ctx.restore();

      // Ground and pebbles.
      ctx.fillRect(0, GROUND, W, 1);
      const gx = g.world % SKY_LEN;
      ctx.save();
      ctx.globalAlpha = 0.5;
      for (const pb of pebbles) for (const off of [-gx, -gx + SKY_LEN]) {
        const x = pb.x + off;
        if (x > -8 && x < W) ctx.fillRect(Math.round(x), GROUND + pb.dy, pb.w, 1);
      }
      ctx.restore();

      // Obstacles.
      for (const o of g.obs) for (let k = 0; k < o.count; k++) sprite(o.sprite, o.x + k * (w(o.sprite) + 2), GROUND);

      // Player and ball.
      const bottom = GROUND - g.y;
      const airborne = g.y > 0;
      const body = airborne ? JUMP : RUN[g.phase === "running" ? Math.floor(g.t * 10) % 2 : 0];
      sprite(body, PX, bottom);
      const top = bottom - h(body);
      if (airborne) {
        sprite(BALL, PX + 8 * P, top - 1);
      } else {
        const hand = top + 8 * P;
        const floor = GROUND;
        const phi = g.t * (g.phase === "running" ? 11 : 6.5);
        const bounce = Math.abs(Math.sin(phi));
        sprite(BALL, PX + 9 * P, hand + (floor - hand) * bounce);
      }
    };

    // Cones from the start (one or a pair); defenders join once the score passes 180.
    const spawn = () => {
      const r = Math.random();
      g.obs.push(
        g.score > 180 && r < 0.3
          ? { x: W + 20, sprite: DEFENDER, count: 1 }
          : { x: W + 20, sprite: CONE, count: r < 0.6 ? 1 : 2 },
      );
    };

    const reset = () => {
      g.speed = START_SPEED;
      g.score = 0;
      g.y = 0;
      g.vy = 0;
      g.obs = [];
    };

    const over = () => {
      g.phase = "over";
      setPhase("over");
      if (g.score > g.hi) {
        g.hi = Math.floor(g.score);
        try { localStorage.setItem(HI_KEY, String(g.hi)); } catch {}
      }
      paintScore();
      setAnnounce(`Game over. Score ${Math.floor(g.score)}. Best ${g.hi}.`);
      draw();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - (g.last || now)) / 1000);
      g.last = now;
      g.t += dt;
      if (g.phase === "running") {
        g.speed = Math.min(MAX_SPEED, g.speed + 9 * dt);
        g.world += g.speed * dt;
        g.score += (g.speed * dt) / 40;
        // Jump physics (y up).
        if (g.y > 0 || g.vy > 0) {
          g.y += g.vy * dt;
          g.vy -= GRAVITY * dt;
          if (g.y <= 0) { g.y = 0; g.vy = 0; }
        }
        for (const o of g.obs) o.x -= g.speed * dt;
        g.obs = g.obs.filter((o) => o.x + o.count * (w(o.sprite) + 2) > -10);
        const last = g.obs[g.obs.length - 1];
        // Keep obstacles a fair jump apart: the gap grows with speed.
        if (!last || last.x < W - (g.speed * 0.62 + 150) - Math.random() * 220) spawn();
        // Collision (with a little forgiveness).
        const pL = PX + 3 * P, pR = PX + 8 * P, pB = GROUND - g.y, pT = pB - h(RUN[0]) + 4;
        for (const o of g.obs) {
          const oL = o.x + 2, oR = o.x + o.count * (w(o.sprite) + 2) - 4, oT = GROUND - h(o.sprite) + 3;
          if (pR > oL && pL < oR && pB > oT && pT < GROUND) { over(); break; }
        }
        paintScore();
      }
      draw();
      if (g.visible && (g.phase === "running" || (g.phase === "idle" && !reduce))) g.raf = requestAnimationFrame(tick);
      else g.raf = 0;
    };
    const run = () => {
      if (!g.raf && g.visible) { g.last = 0; g.raf = requestAnimationFrame(tick); }
    };

    action.current = () => {
      if (g.phase !== "running") {
        reset();
        g.phase = "running";
        setPhase("running");
        setAnnounce("");
        run();
        return;
      }
      if (g.y === 0) g.vy = JUMP_V;
    };

    const io = new IntersectionObserver(([en]) => {
      g.visible = en.isIntersecting;
      if (g.visible) run();
    }, { threshold: 0.2 });
    io.observe(canvas);

    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      if (!g.visible || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("a, button, input, textarea, select, [contenteditable], dialog[open], [role='switch']")) return;
      e.preventDefault();
      action.current();
    };
    addEventListener("keydown", onKey);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // Repaint when the theme flips (colour comes from CSS).
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    paintScore();
    resize();

    return () => {
      cancelAnimationFrame(g.raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      removeEventListener("keydown", onKey);
    };
  }, []);

  const verb = touch ? "Tap" : "SPACE";
  return (
    <div className="game">
      <div className="game-hud">
        <p className="game-score" aria-hidden="true"><span ref={scoreRef}>00000</span> <span ref={hiRef} className="muted">HI 00000</span></p>
        {phase !== "running" && (
          <p className="game-hint">
            <kbd>{verb}</kbd> {phase === "over" ? "to play again" : "to dribble"}
          </p>
        )}
      </div>
      <canvas
        ref={canvasRef}
        className="game-canvas"
        height={H}
        role="img"
        aria-label="Mini game: a basketball player dribbles along a Jakarta skyline and jumps over cones. Press Space or tap to play and jump."
        onPointerDown={(e) => {
          e.preventDefault();
          action.current();
        }}
      />
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
    </div>
  );
}
