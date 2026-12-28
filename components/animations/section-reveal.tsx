"use client";

import { useRef, type ReactNode } from "react";
import { EASE_IN_OUT, EASE_OUT, gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";

type Effect = (tl: gsap.core.Timeline, nodes: HTMLElement[]) => void;

/** Animates --open from 0 to 1. The matching shape is drawn in globals.css. */
const open =
  (duration: number, stagger: number, at: number, zoom = 1.3): Effect =>
  (tl, nodes) => {
    tl.fromTo(
      nodes,
      { "--open": 0 },
      { "--open": 1, duration, stagger, ease: EASE_IN_OUT, clearProps: "--open" },
      at,
    );
    nodes.forEach((node, i) => {
      const photo = node.querySelector("[data-zoom]");
      if (photo)
        tl.from(
          photo,
          { scale: zoom, duration: duration + 0.5, ease: "power3.out", clearProps: "transform" },
          at + i * stagger + duration * 0.15,
        );
    });
  };

/** One entrance per attribute, so each kind of image arrives in its own way. */
const effects: Record<string, Effect> = {
  // Headings rise out of a mask.
  "data-line": (tl, nodes) =>
    tl.from(nodes, { yPercent: 115, rotation: 2, stagger: 0.12, duration: 1.3 }, 0.1),
  // Text and small pieces drift up.
  "data-up": (tl, nodes) =>
    tl.from(
      nodes,
      { y: 44, autoAlpha: 0, stagger: 0.09, clearProps: "transform,opacity,visibility" },
      0.3,
    ),
  // Cards are dealt out of one stack.
  "data-deal": (tl, nodes) => {
    const first = nodes[0].offsetLeft;
    tl.from(
      nodes,
      {
        x: (_, node: HTMLElement) => Math.max(first - node.offsetLeft, -900),
        y: 90,
        rotation: (i) => -14 + i * 3,
        autoAlpha: 0,
        stagger: 0.09,
        duration: 1.5,
        clearProps: "transform,opacity,visibility",
      },
      0.15,
    );
  },
  // A photo grows out of a small rounded window.
  "data-bloom": open(1.6, 0, 0, 1.45),
  // Slanted panels open one after another.
  "data-shutter": open(1.3, 0.13, 0.2, 1.35),
  // Round windows widen over each photo.
  "data-iris": open(1.3, 0.09, 0, 1.4),
  // The drawing appears from left to right, like ink on paper.
  "data-ink": (tl, nodes) =>
    tl.fromTo(
      nodes,
      { "--ink": "100%" },
      { "--ink": "0%", duration: 1.9, ease: "sine.inOut", clearProps: "--ink" },
      0,
    ),
  // Pen strokes draw themselves.
  "data-draw": (tl, nodes) =>
    tl.fromTo(
      nodes,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.1, stagger: 0.08, ease: "power2.inOut", clearProps: "all" },
      0.7,
    ),
  // Paper slides in under the photo.
  "data-paper": (tl, nodes) =>
    tl.from(
      nodes,
      { xPercent: 16, rotation: 3, autoAlpha: 0, stagger: 0.12, duration: 1.6, clearProps: "all" },
      0,
    ),
  // Pins, tape and buttons land with a little weight.
  "data-drop": (tl, nodes) =>
    tl.from(
      nodes,
      { y: -46, autoAlpha: 0, rotation: -10, stagger: 0.35, ease: "back.out(1.6)", duration: 1, clearProps: "all" },
      0.9,
    ),
  // The paper plane flies in on a curve.
  "data-fly": (tl, nodes) => {
    tl.from(nodes, { x: -260, duration: 1.7, ease: "power2.out", clearProps: "x" }, 0.1)
      .from(nodes, { y: 130, duration: 1.7, ease: "back.out(2.2)", clearProps: "y" }, 0.1)
      .from(nodes, { rotation: 38, autoAlpha: 0, duration: 1.7, ease: "power2.out", clearProps: "all" }, 0.1);
  },
};

/**
 * Plays each section's entrance once, then keeps data-drift layers moving with
 * the scroll. Content stays visible without JavaScript and with reduced motion.
 */
export function SectionReveal({
  as: Tag = "section",
  id,
  label,
  className,
  start = 78,
  speed = 1,
  children,
}: {
  as?: "section" | "footer";
  id?: string;
  label?: string;
  className?: string;
  /** How far down the screen the section top is when it plays, in percent. */
  start?: number;
  /** 2 plays the entrance twice as fast. */
  speed?: number;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        if (!el) return;
        const pick = gsap.utils.selector(el);

        // data-drift="12" moves a layer 12% of its height across the screen.
        for (const node of pick("[data-drift]") as HTMLElement[]) {
          const amount = Number(node.dataset.drift);
          gsap.fromTo(
            node,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: SCRUB },
            },
          );
        }

        // Skip anything already on screen, so nothing visible blinks out.
        if (el.getBoundingClientRect().top < (window.innerHeight * start) / 100) return;
        const tl = gsap.timeline({
          defaults: { ease: EASE_OUT, duration: 1.2 },
          scrollTrigger: { trigger: el, start: `top ${start}%`, once: true },
        });
        tl.timeScale(speed);
        for (const [name, play] of Object.entries(effects)) {
          const nodes = pick(`[${name}]`) as HTMLElement[];
          if (nodes.length) play(tl, nodes);
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Tag
      // Both tags are plain block elements, so the ref type is safe to share.
      ref={root as never}
      id={id}
      aria-label={label}
      className={className}
    >
      {children}
    </Tag>
  );
}
