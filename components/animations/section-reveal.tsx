"use client";

import { useRef, type ReactNode } from "react";
import { EASE_IN_OUT, EASE_OUT, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * One entrance per section, played once. Children opt in with data attributes:
 *   data-line   heading line, slides up inside its mask
 *   data-up     short upward fade
 *   data-side   sideways entrance, staggered
 *   data-wipe   image uncovered from the left (or "up" for bottom to top)
 * Content is visible without JavaScript and when reduced motion is on.
 */
export function SectionReveal({
  as: Tag = "section",
  id,
  label,
  className,
  start = "top 72%",
  children,
}: {
  as?: "section" | "footer";
  id?: string;
  label?: string;
  className?: string;
  start?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        // Skip anything already on screen, so nothing visible blinks out.
        if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.72)
          return;
        const pick = gsap.utils.selector(el);
        const tl = gsap.timeline({
          defaults: { ease: EASE_OUT, duration: 0.9 },
          scrollTrigger: { trigger: el, start, once: true },
        });
        const wipes = pick("[data-wipe]");
        const lines = pick("[data-line]");
        const ups = pick("[data-up]");
        const sides = pick("[data-side]");

        wipes.forEach((node, i) => {
          const from =
            node.dataset.wipe === "up"
              ? "inset(100% 0% 0% 0%)"
              : "inset(0% 100% 0% 0%)";
          tl.fromTo(
            node,
            { clipPath: from },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1,
              ease: EASE_IN_OUT,
              clearProps: "clipPath",
            },
            i * 0.12,
          );
        });
        if (lines.length)
          tl.from(lines, { yPercent: 110, stagger: 0.09 }, wipes.length ? 0.25 : 0);
        if (sides.length)
          tl.from(
            sides,
            { x: 72, autoAlpha: 0, stagger: 0.07, clearProps: "transform,opacity,visibility" },
            0.15,
          );
        if (ups.length)
          tl.from(
            ups,
            { y: 26, autoAlpha: 0, stagger: 0.07, clearProps: "transform,opacity,visibility" },
            wipes.length ? 0.45 : 0.2,
          );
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
