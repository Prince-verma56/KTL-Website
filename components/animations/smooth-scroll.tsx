"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { INTRO_EVENT, introIsPlaying } from "@/lib/intro";

/** Eases wheel scrolling and in-page links. Touch keeps its native feel. */
export function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({
        // Each frame covers 7.5% of what is left: a long, soft glide.
        lerp: 0.075,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        // Leave scrolling alone while a menu, photo or the preloader covers the page.
        virtualScroll: () =>
          !introIsPlaying() && !document.querySelector("dialog[open]"),
        anchors: {
          duration: 1.8,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
          lerp: undefined,
          force: true,
        },
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      // Keeps GSAP and the page on one clock. The preloader still needs GSAP to
      // absorb slow frames while the page loads, so this waits until it is over.
      const sync = () => gsap.ticker.lagSmoothing(0);
      if (introIsPlaying()) window.addEventListener(INTRO_EVENT, sync, { once: true });
      else sync();
      return () => {
        window.removeEventListener(INTRO_EVENT, sync);
        gsap.ticker.lagSmoothing(500, 33);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);

  return null;
}
