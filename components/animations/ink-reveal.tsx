"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const W = 480;
const H = 270;
const INK = [23, 21, 19];

/** Where drops of ink land: x and y in the picture, and when they start. */
const DROPS = [
  [0.47, 0.42, 0],
  [0.27, 0.5, 0.1],
  [0.7, 0.55, 0.16],
  [0.08, 0.5, 0.24],
  [0.5, 0.82, 0.26],
  [0.9, 0.66, 0.32],
  [0.2, 0.86, 0.36],
];

/** Smooth value noise, layered so the ink has large lobes and fine feathering. */
function noise(x: number, y: number) {
  // Whole-number hashing. This runs millions of times while the page starts up.
  const hash = (a: number, b: number) => {
    let n = Math.imul(a, 374761393) + Math.imul(b, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  let sum = 0;
  let weight = 0.5;
  for (let octave = 0; octave < 5; octave++) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = (x - ix) ** 2 * (3 - 2 * (x - ix));
    const fy = (y - iy) ** 2 * (3 - 2 * (y - iy));
    const top = hash(ix, iy) * (1 - fx) + hash(ix + 1, iy) * fx;
    const low = hash(ix, iy + 1) * (1 - fx) + hash(ix + 1, iy + 1) * fx;
    sum += weight * (top * (1 - fy) + low * fy);
    x *= 2.1;
    y *= 2.1;
    weight /= 2;
  }
  return sum;
}

/** For every point, the moment (0 to 1) at which the ink reaches it. */
function arrivals() {
  const map = new Float32Array(W * H);
  let min = Infinity;
  let max = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / H;
      let t = Infinity;
      for (const [dx, dy, delay] of DROPS)
        t = Math.min(t, delay + Math.hypot(u - dx, (v - dy) * 0.62) * 1.5);
      t += (noise(u * 9, v * 5.4) - 0.5) * 0.62;
      map[y * W + x] = t;
      min = Math.min(min, t);
      max = Math.max(max, t);
    }
  return map.map((t) => (t - min) / (max - min));
}

/** Ink thins out towards the border, so it never stops in a straight line. */
function strengths() {
  const map = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / H;
      const wobble = (noise(u * 7 + 40, v * 4 + 40) - 0.5) * 0.16;
      const edge = Math.min(u, 1 - u, v * 0.8, (1 - v) * 0.8) + wobble * Math.min(1, 12 * Math.min(u, 1 - u, v, 1 - v));
      const t = Math.min(1, Math.max(0, edge / 0.17));
      map[y * W + x] = t * t * (3 - 2 * t);
    }
  return map;
}

/**
 * Ink drops land on the paper, spread with feathered edges, and dry into the
 * picture underneath. The canvas starts empty, so without scripts or motion the
 * picture is simply there.
 */
export function InkReveal({ className = "", children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        const canvas = el?.querySelector("canvas");
        const context = canvas?.getContext("2d");
        if (!el || !canvas || !context) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.66) return;

        const paper = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [250, 246, 240];
        const map = arrivals();
        const strength = strengths();
        const image = context.createImageData(W, H);
        const { data } = image;
        const FRONT = 0.035; // Width of the feathered edge.
        const DRY = 0.3; // How long the wash stays wet.

        const state = { t: 0 };
        const draw = () => {
          const now = state.t * (1 + FRONT + DRY);
          for (let i = 0, p = 0; i < map.length; i++, p += 4) {
            const age = now - map[i];
            if (age <= 0) {
              data[p] = paper[0];
              data[p + 1] = paper[1];
              data[p + 2] = paper[2];
              data[p + 3] = 255;
              continue;
            }
            const wet = Math.min(age / FRONT, 1);
            const tint = wet * strength[i];
            const left = Math.max(0, 1 - (age - FRONT) / DRY);
            for (let k = 0; k < 3; k++) data[p + k] = paper[k] + (INK[k] - paper[k]) * tint;
            // Dense at the edge, then a thinning wash that lets the drawing show.
            data[p + 3] = 255 * (age < FRONT ? 1 - wet * 0.22 : 0.78 * left * left);
          }
          context.putImageData(image, 0, 0);
        };
        canvas.width = W;
        canvas.height = H;
        draw();

        gsap.to(state, {
          t: 1,
          duration: 3.4,
          ease: "sine.inOut",
          onUpdate: draw,
          onComplete: () => context.clearRect(0, 0, W, H),
          scrollTrigger: { trigger: el, start: "top 66%", once: true },
        });
        gsap.from(el.firstElementChild, {
          scale: 1.06,
          duration: 4.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 66%", once: true },
        });
        return () => context.clearRect(0, 0, W, H);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-clip ${className}`}>
      <div>{children}</div>
      <canvas aria-hidden className="pointer-events-none absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)]" />
    </div>
  );
}
