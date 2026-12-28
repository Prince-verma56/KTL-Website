"use client";

import Image from "next/image";
import { useRef } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import { EASE_IN_OUT, gsap, useGSAP } from "@/lib/gsap";
import { INTRO_EVENT, INTRO_KEY, introIsPlaying } from "@/lib/intro";

/** Longest we hold the page for the fonts and hero photo, in milliseconds. */
const MAX_WAIT = 2600;

/** A torn paper edge. Fixed points, so server and client always agree. */
const TORN =
  "M0 0H1440V62L1412 74 1386 60 1351 81 1322 70 1290 88 1262 72 1227 90 1196 80 1160 97 1131 82 1098 99 1070 91 1034 108 1003 93 969 111 942 100 905 118 876 103 843 121 811 109 780 126 748 113 712 131 684 119 650 137 617 124 583 141 556 130 519 148 490 135 455 152 427 141 391 159 360 146 327 163 296 151 262 169 233 157 197 174 168 162 131 180 102 167 66 184 36 172 0 188Z";

function heroReady() {
  const img = document.querySelector<HTMLImageElement>("[data-hero-photo]");
  if (!img || img.complete) return Promise.resolve();
  return new Promise<void>((resolve) => {
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
}

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (!introIsPlaying() || !contextSafe) return;
      let cancelled = false;

      const finish = () => {
        document.documentElement.dataset.intro = "done";
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {
          // Private browsing can block storage. The intro then plays again.
        }
      };

      // CSS hides the food until now, so it never shows before its entrance.
      gsap.set("[data-momo], [data-left], [data-right]", { visibility: "visible" });
      const enter = gsap
        .timeline({ defaults: { ease: "expo.out", duration: 0.7 } })
        .from("[data-momo]", { yPercent: 90, scale: 0.8, opacity: 0 }, 0.1)
        .from("[data-left]", { x: "-45vw", rotation: -70 }, 0.25)
        .from("[data-right]", { x: "45vw", rotation: 70 }, 0.33);

      const tear = contextSafe(() => {
        gsap
          .timeline({ onComplete: finish })
          .to("[data-left]", { x: "-30vw", y: 60, rotation: -40, autoAlpha: 0, duration: 0.45, ease: "power2.in" })
          .to("[data-right]", { x: "30vw", y: 60, rotation: 40, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 0)
          .to("[data-momo]", { y: 40, scale: 0.86, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 0.05)
          .add(() => window.dispatchEvent(new Event(INTRO_EVENT)), 0.4)
          .to("[data-sheet]", { yPercent: -125, duration: 0.85, ease: EASE_IN_OUT }, 0.3);
      });

      const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));
      const assets = Promise.all([document.fonts.ready, heroReady()]);
      Promise.all([enter.then(), Promise.race([assets, timeout])]).then(() => {
        if (!cancelled) tear();
      });

      return () => {
        cancelled = true;
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader" aria-hidden>
      <div data-sheet className="absolute inset-0">
        <svg
          viewBox="0 0 1440 190"
          preserveAspectRatio="none"
          className="absolute top-[calc(100%-2px)] h-[14vw] max-h-48 w-full"
        >
          <path d={TORN} className="translate-y-2 fill-line" />
          <path d={TORN} className="fill-cream" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 bg-cream">
          <div data-mark>
            <Wordmark className="text-[clamp(5rem,11vw,9rem)]" />
          </div>
          <div className="relative w-[clamp(13rem,26vw,22rem)]">
            <div data-momo>
              <Image src="/images/cutout-momo.webp" alt="" width={640} height={320} sizes="352px" loading="eager" />
            </div>
            <div data-left className="absolute top-1/4 right-full mr-[8%] w-[48%]">
              <Image src="/images/cutout-fingers.webp" alt="" width={640} height={577} sizes="170px" loading="eager" />
            </div>
            <div data-right className="absolute bottom-1/3 left-full ml-[8%] w-[44%]">
              <Image src="/images/cutout-fingers.webp" alt="" width={640} height={577} sizes="170px" loading="eager" className="-scale-x-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
