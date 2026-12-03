"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A tiny endless runner: a pixel runner crosses a Jakarta skyline. Jump over cones, duck under birds.
 *   Space / ↑ / tap        start, jump
 *   ↓ / S (hold), swipe down   duck; in the air it drops you faster
 * High score in localStorage. Drawn on a canvas in the current text colour, so it follows light/dark.
 * Original sprites — no assets from other games.
 */

const P = 2; // CSS px per sprite pixel
const H = 104; // canvas height (CSS px)
const GROUND = H - 14;
const PX = 28; // runner x
const GRAVITY = 2300;
const FAST_FALL = 3;
const JUMP_V = 560;
const START_SPEED = 300;
const MAX_SPEED = 760;
const HI_KEY = "runner-hi";

type Sprite = string[];

// Runner seen from the side, facing right, 12×15: body leans forward, arms bent and swinging opposite
// the legs. Frame A: front foot planted, back leg kicked up. Frame B: passing, front knee driving up.
const RUN: [Sprite, Sprite] = [
  [
    "........###.",
    "........####",
    "........###.",
    ".........#..",
    ".......####.",
    "......#.##.#",
    ".....#..##.#",
    "........##..",
    ".......###..",
    "......#...#.",
    ".....#.....#",
    "...##......#",
    "..#........#",
    "...........#",
    "..........##",
  ],
  [
    "........###.",
    "........####",
    "........###.",
    ".........#..",
    "........###.",
    ".......####.",
    "......#.##..",
    "........##.#",
    ".......###..",
    ".......#.##.",
    ".......#...#",
    ".......#..##",
    ".......#....",
    ".......#....",
    "......###...",
  ],
];
// Airborne: knees tucked forward, arms up for balance.
const JUMP: Sprite = [
  "........###.",
  "........####",
  "........###.",
  ".........#..",
  "......#####.",
  ".....#.##..#",
  "....#..##...",
  ".......##...",
  ".......###..",
  "......#..##.",
  ".....#....#.",
  ".....#...#..",
  "....##...##.",
  "............",
  "............",
];
// Crouched forward, 14×9 — low enough to pass under a mid-height bird.
const DUCK: [Sprite, Sprite] = [
  [
    ".........###..",
    ".........###..",
    "......#####...",
    "....#####.#...",
    "..######...#..",
    ".#######......",
    ".#....##......",
    "#......#......",
    "##.....##.....",
  ],
  [
    ".........###..",
    ".........###..",
    "......#####...",
    "....#####.#...",
    "..######...#..",
    ".#######......",
    "..#..##.......",
    "..#...#.......",
    ".##...##......",
  ],
];
const CONE: Sprite = ["...#...", "...#...", "..###..", "..#.#..", ".#####.", ".#...#.", ".#####.", "#######", "#######"];
const BIRD: [Sprite, Sprite] = [
  ["..#........", "..##.......", "..###......", ".######.##.", "###########", "....####...", "...........", "..........."],
  ["...........", "...........", "...........", ".######.##.", "###########", "...####....", "..###......", "..##......."],
];
const CLOUD: Sprite = ["....####....", "..##....##..", ".#........#.", "#..........#", "############"];

/** alt = height of the obstacle's bottom above the ground (birds fly). */
type Obstacle = { x: number; kind: "cone" | "bird"; count: number; alt: number };

const sw = (s: Sprite) => s[0].length * P;
const sh = (s: Sprite) => s.length * P;
// Bird altitudes: low (jump it), mid (duck under it), high (just run).
const BIRD_ALTS = [4, 20, 40];

/** Skyline outline segments (generated once): low-rise blocks, towers, and Monas. */
function makeSkyline(length: number) {
  const parts: { x: number; w: number; h: number; monas?: boolean }[] = [];
  let x = 0;
  let i = 0;
  while (x < length) {
    if (i % 9 === 4) {
      parts.push({ x, w: 34, h: 60, monas: true });
      x += 34 + 30;
    } else {
      const bw = 18 + ((i * 37) % 40);
      const bh = 12 + ((i * 53) % 40);
      parts.push({ x, w: bw, h: bh });
      x += bw + 10 + ((i * 29) % 46);
    }
    i++;
  }
  return parts;
}

export function RunnerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const hiRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "running" | "over">("idle");
  const [touch, setTouch] = useState(false);
  const [announce, setAnnounce] = useState("");
  const jump = useRef<() => void>(() => {});
  const duck = useRef<(on: boolean) => void>(() => {});

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    const SKY_LEN = 1600;
    const sky = makeSkyline(SKY_LEN);
    const pebbles = Array.from({ length: 40 }, (_, i) => ({ x: (i * 97) % SKY_LEN, dy: 4 + ((i * 7) % 7), w: 2 + ((i * 5) % 5) }));
    const clouds = [{ x: 120, y: 14 }, { x: 520, y: 24 }, { x: 900, y: 10 }, { x: 1300, y: 20 }];

    const g = {
      phase: "idle" as "idle" | "running" | "over",
      t: 0,
      speed: START_SPEED,
      score: 0,
      hi: Number(localStorage.getItem(HI_KEY) ?? 0) || 0,
      y: 0, // height above ground
      vy: 0,
      ducking: false,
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

    /** The runner's current sprite (also used for its hitbox). */
    const pose = (): Sprite => {
      if (g.y > 0) return JUMP;
      const stride = g.phase === "running" ? Math.floor(g.t * 12) % 2 : 0;
      return g.ducking && g.phase === "running" ? DUCK[stride] : RUN[stride];
    };
    const obSprite = (o: Obstacle) => (o.kind === "bird" ? BIRD[Math.floor(g.t * 6) % 2] : CONE);

    const draw = () => {
      if (!W) return;
      const fg = getComputedStyle(canvas).color;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;

      // Skyline (parallax) and clouds, faint.
      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.lineWidth = 1;
      const sx = (g.world * 0.25) % SKY_LEN;
      for (const off of [-sx, -sx + SKY_LEN]) {
        ctx.beginPath();
        for (const b of sky) {
          const x0 = Math.round(b.x + off) + 0.5;
          if (x0 > W + 80 || x0 + b.w < -80) continue;
          if (b.monas) {
            const cx = x0 + b.w / 2;
            ctx.moveTo(x0, GROUND); ctx.lineTo(x0, GROUND - 8); ctx.lineTo(x0 + b.w, GROUND - 8); ctx.lineTo(x0 + b.w, GROUND);
            ctx.moveTo(cx - 4, GROUND - 8); ctx.lineTo(cx - 2, GROUND - b.h + 10); ctx.lineTo(cx + 2, GROUND - b.h + 10); ctx.lineTo(cx + 4, GROUND - 8);
            ctx.moveTo(cx - 4, GROUND - b.h + 10); ctx.lineTo(cx + 4, GROUND - b.h + 10);
            ctx.moveTo(cx - 2, GROUND - b.h + 10); ctx.lineTo(cx, GROUND - b.h); ctx.lineTo(cx + 2, GROUND - b.h + 10);
          } else {
            ctx.moveTo(x0, GROUND); ctx.lineTo(x0, GROUND - b.h); ctx.lineTo(x0 + b.w, GROUND - b.h); ctx.lineTo(x0 + b.w, GROUND);
            if (b.h > 36) { ctx.moveTo(x0 + b.w / 2, GROUND - b.h); ctx.lineTo(x0 + b.w / 2, GROUND - b.h - 8); }
          }
        }
        ctx.stroke();
      }
      const cxOff = (g.world * 0.08) % SKY_LEN;
      for (const c of clouds) for (const off of [-cxOff, -cxOff + SKY_LEN]) {
        const x = c.x + off;
        if (x > -40 && x < W + 40) sprite(CLOUD, x, c.y + sh(CLOUD));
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

      for (const o of g.obs) {
        const s = obSprite(o);
        for (let k = 0; k < o.count; k++) sprite(s, o.x + k * (sw(s) + 2), GROUND - o.alt);
      }
      sprite(pose(), PX, GROUND - g.y);
    };

    // Cones from the start (one or a pair); birds join at 120 points, at one of three heights.
    const spawn = () => {
      const r = Math.random();
      g.obs.push(
        g.score > 120 && r < 0.35
          ? { x: W + 20, kind: "bird", count: 1, alt: BIRD_ALTS[Math.floor(Math.random() * BIRD_ALTS.length)] }
          : { x: W + 20, kind: "cone", count: r < 0.65 ? 1 : 2, alt: 0 },
      );
    };

    const reset = () => {
      g.speed = START_SPEED;
      g.score = 0;
      g.y = 0;
      g.vy = 0;
      g.ducking = false;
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
        if (g.y > 0 || g.vy > 0) {
          g.y += g.vy * dt;
          g.vy -= GRAVITY * (g.ducking ? FAST_FALL : 1) * dt;
          if (g.y <= 0) { g.y = 0; g.vy = 0; }
        }
        for (const o of g.obs) o.x -= g.speed * (o.kind === "bird" ? 1.08 : 1) * dt;
        g.obs = g.obs.filter((o) => o.x + o.count * (sw(obSprite(o)) + 2) > -10);
        const last = g.obs[g.obs.length - 1];
        // Keep obstacles a fair distance apart: the gap grows with speed.
        if (!last || last.x < W - (g.speed * 0.62 + 150) - Math.random() * 220) spawn();
        // Collision (with a little forgiveness).
        const body = pose();
        const pL = PX + 3 * P, pR = PX + sw(body) - 3 * P, pB = GROUND - g.y, pT = pB - sh(body) + 3;
        for (const o of g.obs) {
          const s = obSprite(o);
          const oL = o.x + 2, oR = o.x + o.count * (sw(s) + 2) - 4;
          const oB = GROUND - o.alt - 2, oT = GROUND - o.alt - sh(s) + 4;
          if (pR > oL && pL < oR && pB > oT && pT < oB) { over(); break; }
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

    jump.current = () => {
      if (g.phase !== "running") {
        reset();
        g.phase = "running";
        setPhase("running");
        setAnnounce("");
        run();
        return;
      }
      if (g.y === 0 && !g.ducking) g.vy = JUMP_V;
    };
    duck.current = (on) => {
      if (g.phase === "running") g.ducking = on;
    };

    const io = new IntersectionObserver(([en]) => {
      g.visible = en.isIntersecting;
      if (g.visible) run();
    }, { threshold: 0.2 });
    io.observe(canvas);

    const isControl = (t: EventTarget | null) =>
      !!(t as HTMLElement | null)?.closest?.("a, button, input, textarea, select, [contenteditable], dialog[open], [role='switch']");
    const onKeyDown = (e: KeyboardEvent) => {
      if (!g.visible || e.metaKey || e.ctrlKey || e.altKey || isControl(e.target)) return;
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (!e.repeat) jump.current();
      } else if ((e.code === "ArrowDown" || e.code === "KeyS") && g.phase === "running") {
        e.preventDefault();
        duck.current(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "ArrowDown" || e.code === "KeyS") duck.current(false);
    };
    addEventListener("keydown", onKeyDown);
    addEventListener("keyup", onKeyUp);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    paintScore();
    resize();

    return () => {
      cancelAnimationFrame(g.raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      removeEventListener("keydown", onKeyDown);
      removeEventListener("keyup", onKeyUp);
    };
  }, []);

  // Touch: tap jumps, a downward swipe ducks briefly.
  const swipe = useRef<{ y: number; ducked: boolean; timer?: number } | null>(null);

  return (
    <div className="game">
      <div className="game-hud">
        <p className="game-score" aria-hidden="true"><span ref={scoreRef}>00000</span> <span ref={hiRef} className="muted">HI 00000</span></p>
        {phase !== "running" && (
          <p className="game-hint">
            {touch ? (
              <><kbd>Tap</kbd> {phase === "over" ? "to run again" : "to run"} · swipe down to duck</>
            ) : (
              <><kbd>SPACE</kbd> {phase === "over" ? "to run again" : "to run"} · <kbd>↓</kbd> to duck</>
            )}
          </p>
        )}
      </div>
      <canvas
        ref={canvasRef}
        className="game-canvas"
        height={H}
        role="img"
        aria-label="Mini game: a runner crosses a Jakarta skyline, jumping over cones and ducking under birds. Space or tap to run and jump, down arrow or swipe down to duck."
        onPointerDown={(e) => {
          e.preventDefault();
          if (e.pointerType === "mouse") { jump.current(); return; }
          swipe.current = { y: e.clientY, ducked: false };
        }}
        onPointerMove={(e) => {
          const s = swipe.current;
          if (!s || s.ducked || e.clientY - s.y < 24) return;
          s.ducked = true;
          duck.current(true);
          s.timer = window.setTimeout(() => duck.current(false), 450);
        }}
        onPointerUp={() => {
          const s = swipe.current;
          swipe.current = null;
          if (s && !s.ducked) jump.current();
        }}
      />
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
    </div>
  );
}
