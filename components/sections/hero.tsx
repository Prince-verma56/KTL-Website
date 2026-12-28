"use client";

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { EASE_OUT, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { INTRO_EVENT, introIsPlaying } from "@/lib/intro";

const steam = [
  "left-[42%] top-[4%] w-[16%] [animation-delay:0.6s]",
  "left-[52%] top-[0%] w-[14%] [animation-delay:2s]",
  "left-[60%] top-[6%] w-[15%] [animation-delay:3.4s]",
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The entrance only runs when the preloader is covering the hero.
        let onReveal: (() => void) | undefined;
        if (introIsPlaying()) {
          const tl = gsap
            .timeline({ paused: true, defaults: { ease: EASE_OUT, duration: 1 } })
            .from("[data-field]", { xPercent: 40, duration: 1.1 }, 0)
            .from("[data-label]", { y: 18, autoAlpha: 0, duration: 0.6 }, 0.25)
            .from("[data-line]", { yPercent: 110, stagger: 0.1 }, 0.3)
            .fromTo(
              "[data-script]",
              { clipPath: "inset(-30% 100% -40% -5%)" },
              { clipPath: "inset(-30% -8% -40% -5%)", duration: 0.9, ease: "power2.inOut", clearProps: "clipPath" },
              0.6,
            )
            .from("[data-intro-up]", { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.8 }, 0.85)
            .from("[data-food]", { x: 140, y: 60, rotation: 5, autoAlpha: 0, duration: 1.2 }, 0.2);
          onReveal = () => tl.play();
          window.addEventListener(INTRO_EVENT, onReveal, { once: true });
        }

        gsap.to("[data-food-drift]", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => {
          if (onReveal) window.removeEventListener(INTRO_EVENT, onReveal);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      aria-label="Welcome"
      className="relative overflow-clip lg:flex lg:min-h-[clamp(41rem,61vw,58rem)] lg:items-center xl:max-[100rem]:min-h-[clamp(41rem,61vw,max(100svh,46rem))]"
    >
      <div
        data-field
        aria-hidden
        className="hero-field absolute right-0 bottom-0 h-[95vw] w-full bg-orange sm:h-[min(84vw,37rem)] lg:h-full lg:w-[47%] xl:w-[52.8%]"
      />

      <div className="wrap relative z-10 pt-28 sm:pt-32 lg:pt-28 lg:pb-14">
        <p
          data-label
          className="text-[0.8125rem] font-bold tracking-[0.12em] uppercase xs:tracking-[0.14em] lg:text-sm"
        >
          Street flavors × local favorites
        </p>
        <h1 className="display mt-2 text-[clamp(2.3rem,10.9vw,4.5rem)] leading-[0.96] tracking-[-0.02em] lg:text-[clamp(3.6rem,6.1vw,6rem)]">
          <span className="line-mask">
            <span data-line className="block">
              A Unique Bite of{" "}
            </span>
          </span>
          <span className="line-mask">
            <span data-line className="block">
              Street-Style{" "}
            </span>
          </span>
          <span
            data-script
            className="mt-[0.02em] ml-[0.12em] block w-fit origin-bottom-left -rotate-5 font-script text-[1.72em] sm:text-[1.55em] leading-[1.15] font-normal tracking-normal text-orange not-italic"
          >
            Happiness
          </span>
        </h1>
        <p
          data-intro-up
          className="mt-3 max-w-[27.5rem] text-[1.0625rem] sm:text-xl sm:leading-[1.55] lg:mt-5"
        >
          Momos, snacks, burgers and more, prepared fresh, loaded with flavor,
          and made for every food lover in Mathura.
        </p>
        <div data-intro-up className="mt-7 flex flex-wrap gap-3 lg:mt-9">
          <ButtonLink href="#menu">Explore Menu</ButtonLink>
          <ButtonLink href="#story" variant="secondary">
            Watch Our Story
          </ButtonLink>
        </div>
      </div>

      <div
        data-food
        className="relative -mr-2 ml-auto w-[min(112vw,48rem)] mt-20 max-sm:-ml-[3vw] sm:mt-8 lg:mt-0 lg:absolute lg:-right-[2.2vw] lg:bottom-0 lg:w-[53vw] xl:w-[min(61vw,60rem)]"
      >
        <div data-food-drift className="relative">
          <Image
            data-hero-photo
            src="/images/hero-momos.webp"
            alt="Bamboo steamer with four steamed momos topped with chilli chutney, beside a bowl of red chutney"
            width={1280}
            height={960}
            sizes="(min-width: 1024px) 61vw, (min-width: 640px) 48rem, 112vw"
            preload
            fetchPriority="high"
            className="h-auto w-full"
          />
          {steam.map((position) => (
            <span key={position} aria-hidden className={`steam absolute aspect-[1/2] ${position}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
