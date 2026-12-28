"use client";

import Image from "next/image";
import { useRef } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { INTRO_EVENT, INTRO_KEY, introIsPlaying } from "@/lib/intro";
import { coatShape, drawPour } from "@/lib/pour";

/** Longest we hold the page for the fonts and hero photo, in milliseconds. */
const MAX_WAIT = 3500;
const STEPS = 96;
/** The sauce covers the whole screen from this percentage on. */
const FULL = 0.86;
/** Where the momo floats once the sauce has lifted it, from the top. */
const FLOAT_LINE = 0.74;

/** Ingredients around the name. They hover, then drop into the sauce one by one. */
const SCATTER = [
  { src: "coriander", w: 240, h: 266, left: 31, top: 13, size: 5, turn: -18, at: 0.62 },
  { src: "chilli", w: 240, h: 538, left: 13, top: 20, size: 3.4, turn: 28, at: 0.3 },
  { src: "ring", w: 180, h: 178, left: 46, top: 8, size: 3.4, turn: 0, at: 0.44 },
  { src: "onion", w: 180, h: 191, left: 61, top: 13, size: 3.2, turn: 20, at: 0.7 },
  { src: "chilli", w: 240, h: 538, left: 77, top: 8, size: 3.1, turn: -38, at: 0.36 },
  { src: "coriander", w: 240, h: 266, left: 87, top: 25, size: 4.8, turn: 32, at: 0.52 },
  { src: "onion", w: 180, h: 191, left: 6, top: 43, size: 3, turn: -12, at: 0.58 },
  { src: "ring", w: 180, h: 178, left: 92, top: 47, size: 2.8, turn: 0, at: 0.24 },
  { src: "coriander", w: 240, h: 266, left: 31, top: 74, size: 4.2, turn: 60, at: 0.12 },
  { src: "chilli", w: 240, h: 538, left: 67, top: 70, size: 2.8, turn: 64, at: 0.16 },
];

const STATUS = ["Steaming the momos", "Pouring the chutney", "Ready to serve"];

/** Chutney thrown out when the pour lands: direction x, height y, size. */
const SPLASH = [
  { x: -0.95, y: -0.36, size: 0.17 },
  { x: -0.66, y: -0.62, size: 0.11 },
  { x: -0.36, y: -0.46, size: 0.08 },
  { x: 0.32, y: -0.6, size: 0.1 },
  { x: 0.62, y: -0.42, size: 0.15 },
  { x: 0.92, y: -0.54, size: 0.1 },
];

function heroReady() {
  const img = document.querySelector<HTMLImageElement>("[data-hero-photo]");
  if (!img || img.complete) return Promise.resolve();
  return new Promise<void>((resolve) => {
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
}

/** Height of the sauce at x (0 to 1), as a fraction of the screen. */
function surface(x: number, progress: number, time: number) {
  const level = progress / FULL;
  const swell = 0.03 * Math.sin(Math.PI * Math.min(1, level * 0.9 + 0.28));
  return (
    0.94 - level * 1.04 +
    swell * Math.sin(x * 7 + time * 3.6) +
    swell * 0.5 * Math.sin(x * 13 - time * 2.7)
  );
}

function waveShape(level: number, time: number) {
  const points = Array.from({ length: STEPS + 1 }, (_, i) => {
    const x = i / STEPS;
    return `${(x * 100).toFixed(2)}% ${(surface(x, level, time) * 100).toFixed(2)}%`;
  });
  return `polygon(${points.join(",")},100% 101%,0% 101%)`;
}

/** The full sheet with a slanted gap that widens from the middle. */
function splitShape(gap: number) {
  const slant = 9;
  const [a, b] = [50 - gap, 50 + gap];
  return `polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${a + slant}% 0%,${b + slant}% 0%,${b - slant}% 100%,${a - slant}% 100%,${a + slant}% 0%,0% 0%)`;
}

/** Drawn twice, dark on cream and white on orange, so the sauce recolors it. */
function Face({ tone }: { tone: "light" | "orange" }) {
  return (
    <>
      {/* Centred on the screen. It moves up a little to make room for the momo. */}
      <div className="absolute inset-0 flex translate-y-[calc(var(--lift,0)*-1vh)] flex-col items-center justify-center">
        <Wordmark tone={tone} className="items-center text-[clamp(5.5rem,min(15vw,25vh),13rem)]" />
      </div>
      <p data-status className="absolute bottom-[calc(4vh+0.5rem)] left-[5.5vw] text-[0.9375rem] font-bold sm:text-lg">
        {STATUS[0]}
      </p>
      <p className="absolute right-[5.5vw] bottom-[4vh] flex items-baseline font-display text-[clamp(4rem,10vw,9rem)] leading-none font-black tracking-[-0.04em] italic">
        <span data-count>0</span>
        <span className="ml-[0.06em] text-[0.45em]">%</span>
      </p>
    </>
  );
}

/**
 * About two seconds. The name sits in the centre with ingredients hovering
 * around it. Sauce rises with the percentage and lifts a momo, the ingredients
 * drop in, and chutney pours over the momo. At 100% the momo jumps, and the
 * orange sheet splits open on the hero.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (!el || !introIsPlaying() || !contextSafe) return;
      const find = (name: string) => el.querySelector<HTMLElement>(`[${name}]`)!;
      const sauce = find("data-sauce");
      const base = find("data-base");
      const rider = find("data-rider");
      const drops = find("data-drops");
      const cap = find("data-cap");
      const canvas = el.querySelector("canvas")!;
      const context = canvas.getContext("2d")!;
      const statuses = el.querySelectorAll("[data-status]");
      const counts = el.querySelectorAll("[data-count]");
      const state = { percent: 0, gap: 1.2, head: 0, tail: 0, coat: 0 };
      let cancelled = false;

      const momoWidth = find("data-momo").offsetWidth;
      const ratio = Math.min(2, window.devicePixelRatio);
      const pourWidth = canvas.offsetWidth;
      canvas.width = pourWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      context.scale(ratio, ratio);

      // Start from the wave the server drew, and let a slow frame pause the scene
      // for a moment instead of making it jump ahead.
      gsap.ticker.lagSmoothing(60, 17);
      const born = gsap.ticker.time;

      const draw = () => {
        const time = gsap.ticker.time - born;
        const level = state.percent / 100;
        const text = String(Math.round(state.percent));
        for (const node of counts) if (node.textContent !== text) node.textContent = text;
        sauce.style.clipPath = waveShape(level, time);

        const status = STATUS[state.percent < 42 ? 0 : state.percent < 99 ? 1 : 2];
        for (const node of statuses) if (node.textContent !== status) node.textContent = status;

        // The name gives way as the sauce lifts the momo up beneath it.
        const room = Math.min(1, Math.max(0, level / 0.34));
        el.style.setProperty("--lift", (16 * room * room * (3 - 2 * room)).toFixed(2));
        const top = surface(0.5, level, time);
        const slope = surface(0.54, level, time) - surface(0.46, level, time);
        const x = el.clientWidth / 2;
        const y = Math.max(top, FLOAT_LINE + 0.01 * Math.sin(time * 3.4)) * el.clientHeight;
        gsap.set(rider, { x, y, rotation: slope * 220 + Math.sin(time * 2.4) * 3 });
        gsap.set(drops, { x, y });

        drawPour(context, state, {
          width: pourWidth,
          contact: y - momoWidth * 0.29,
          thickness: momoWidth * 0.15,
          time,
        });
        cap.style.clipPath = coatShape(state.coat);
      };

      const finish = () => {
        document.documentElement.dataset.intro = "done";
        ScrollTrigger.refresh();
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {
          // Private browsing can block storage. The intro then plays again.
        }
      };

      gsap.set(rider, { visibility: "visible" });
      draw();
      gsap.ticker.add(draw);

      const pour = gsap
        .timeline()
        .to(state, { percent: 90, duration: 1.8, ease: "sine.inOut" })
        .to(state, { percent: 97, duration: 0.45, ease: "sine.out" })
        .fromTo("[data-halo]", { opacity: 0, scale: 0.6, rotation: -50 }, { opacity: 0.18, scale: 1, rotation: 0, duration: 1, ease: "power3.out" }, 0)
        .from("[data-momo]", { yPercent: 70, duration: 0.9, ease: "power3.out" }, 0);

      gsap.utils.toArray<HTMLElement>("[data-bit]", el).forEach((node, i) => {
        const { at, turn } = SCATTER[i];
        pour
          .to(node, { y: "-3.5vh", rotation: turn * 0.4, duration: 0.22, ease: "sine.out" }, at)
          .to(node, { y: "115vh", rotation: turn < 0 ? -260 : 260, duration: 0.95, ease: "power2.in" }, at + 0.22);
      });

      // The pour falls like a real one: a heavy drop, a ribbon, then its tail.
      const land = 1.12;
      pour
        .to(state, { head: 1, duration: 0.36, ease: "power2.in" }, land - 0.36)
        .to(state, { tail: 1, duration: 0.42, ease: "power2.in" }, land + 0.42)
        .to(state, { coat: 1, duration: 1.05, ease: "sine.out" }, land - 0.03)
        .fromTo("[data-cap]", { scaleY: 0.74 }, { scaleY: 0.94, duration: 1.1, ease: "sine.out" }, land)
        .to("[data-momo]", { scaleY: 0.92, scaleX: 1.04, duration: 0.2, ease: "power2.out" }, land)
        .to("[data-momo]", { scaleY: 1, scaleX: 1, duration: 0.7, ease: "sine.inOut" }, land + 0.2);

      // A slow phone has already waited for the page to start, so it gets a
      // quicker version: up to twice the speed.
      const pace = Math.min(2, Math.max(1, performance.now() / 1200));
      pour.timeScale(pace);

      const splash = (tl: gsap.core.Timeline, at: number, force: number) => {
        gsap.utils.toArray<HTMLElement>("[data-drop]", el).forEach((node, i) => {
          const { x, y } = SPLASH[i];
          tl.fromTo(
            node,
            { x: 0, scale: 0.3, autoAlpha: 1 },
            { x: x * momoWidth * force, scale: 1, rotation: x * 200, duration: 0.6, ease: "none", immediateRender: false },
            at,
          )
            .fromTo(node, { y: 0 }, { y: y * momoWidth * force, duration: 0.26, ease: "power2.out", immediateRender: false }, at)
            .to(node, { y: momoWidth * 0.5 * force, duration: 0.34, ease: "power2.in" }, at + 0.26)
            .to(node, { autoAlpha: 0, duration: 0.1 }, at + 0.5);
        });
      };
      splash(pour, land, 1);

      const reveal = contextSafe(() => {
        const out = gsap.timeline({ onComplete: finish }).timeScale(Math.min(1.5, pace));
        out
          .to(state, { percent: 100, duration: 0.4, ease: "sine.out" })
          .add(() => {
            gsap.ticker.remove(draw);
            base.style.display = "none";
            // The scrollbar returns now, while the sheet still hides the page.
            document.documentElement.dataset.intro = "reveal";
          })
          .to("[data-momo]", { scaleY: 0.8, scaleX: 1.12, duration: 0.16, ease: "power2.out" })
          .to("[data-momo]", { scaleY: 1.06, scaleX: 0.96, y: "-16vh", rotation: -12, duration: 0.34, ease: "power2.out" })
          .to("[data-momo]", { y: "70vh", rotation: 30, duration: 0.6, ease: "power2.in" })
          .to("[data-side=left]", { x: "-55vw", rotation: -120, duration: 0.7, ease: "power2.in" }, "<-0.2")
          .to("[data-side=right]", { x: "55vw", rotation: 120, duration: 0.7, ease: "power2.in" }, "<")
          .addLabel("split", "<0.1")
          .add(() => window.dispatchEvent(new Event(INTRO_EVENT)), "split+=0.15")
          .to(
            state,
            {
              gap: 62,
              duration: 1.05,
              // Opens at once: a slow start would show as a hairline.
              ease: "sine.inOut",
              onUpdate: () => {
                sauce.style.clipPath = splitShape(state.gap);
              },
            },
            "split",
          );
        // The jump flings the last of the chutney outwards.
        splash(out, 0.52, 1.7);
      });

      const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));
      const assets = Promise.all([document.fonts.ready, heroReady()]);
      Promise.all([pour.then(), Promise.race([assets, timeout])]).then(() => {
        if (!cancelled) reveal();
      });

      return () => {
        cancelled = true;
        gsap.ticker.remove(draw);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader [--momo:clamp(13rem,min(24vw,42vh),22rem)]" aria-hidden>
      <div data-base className="absolute inset-0 bg-cream text-charcoal">
        <div className="absolute inset-0 grid place-items-center">
          <Image data-halo src="/images/brush-disc.webp" alt="" width={1100} height={1100} sizes="70vw" loading="eager" className="h-auto w-[min(92vw,86vh)] opacity-0" />
        </div>
        <Face tone="light" />
      </div>
      <div data-sauce className="absolute inset-0 bg-orange text-white" style={{ clipPath: waveShape(0, 0) }}>
        <Face tone="orange" />
      </div>
      {SCATTER.map(({ src, w, h, left, top, size, turn }, i) => (
        <div key={i} data-bit className="absolute -translate-x-1/2" style={{ left: `${left}vw`, top: `${top}vh`, width: `${size}rem` }}>
          <div className="bob" style={{ animationDelay: `${-i * 0.37}s` }}>
            <Image src={`/images/bit-${src}.webp`} alt="" width={w} height={h} sizes="90px" loading="eager" style={{ rotate: `${turn}deg` }} />
          </div>
        </div>
      ))}
      <canvas className="absolute top-0 left-1/2 h-full w-[calc(var(--momo)*0.7)] -translate-x-1/2" />
      <div data-rider className="absolute top-0 left-0">
        <div className="absolute w-(--momo) -translate-x-1/2 -translate-y-[62%]">
          <div data-momo className="relative origin-bottom">
            <Image src="/images/cutout-momo.webp" alt="" width={640} height={320} sizes="352px" loading="eager" />
            <div data-cap className="absolute -top-[9%] left-[23%] w-[52%] origin-top">
              <Image src="/images/chutney-cap.webp" alt="" width={640} height={625} sizes="190px" loading="eager" />
            </div>
          </div>
        </div>
      </div>
      <div data-drops className="absolute top-0 left-0">
        {SPLASH.map(({ size }, i) => (
          <div
            key={i}
            data-drop
            className="invisible absolute bottom-[calc(var(--momo)*0.24)]"
            style={{ width: `calc(var(--momo) * ${size})` }}
          >
            <Image src={`/images/bit-${i % 2 ? "drop" : "splash"}.webp`} alt="" width={120} height={i % 2 ? 117 : 126} sizes="40px" loading="eager" />
          </div>
        ))}
      </div>
      <div data-side="left" className="absolute top-[62%] left-[11vw] sm:top-[57%] w-[clamp(5rem,10vw,9.5rem)]">
        <Image className="bob" src="/images/cutout-fingers.webp" alt="" width={640} height={577} sizes="170px" preload />
      </div>
      <div data-side="right" className="absolute top-[64%] right-[11vw] sm:top-[59%] w-[clamp(5rem,9vw,8.5rem)]">
        <Image src="/images/cutout-fingers.webp" alt="" width={640} height={577} sizes="170px" preload className="bob [animation-delay:-1.1s] [scale:-1_1]" />
      </div>
    </div>
  );
}
