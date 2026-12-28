"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { BrushUnderline, LeafSprig, Sparks } from "@/components/ui/doodles";
import { Wordmark } from "@/components/ui/wordmark";
import { EASE_OUT, gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";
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
            .timeline({ paused: true, defaults: { ease: EASE_OUT, duration: 1.5 } })
            .from("[data-disc]", { scale: 0.3, rotation: -120, autoAlpha: 0, duration: 1.8 }, 0)
            .from("[data-food]", { y: 190, scale: 0.86, rotation: 7, autoAlpha: 0, duration: 1.9 }, 0.12)
            .from("[data-label]", { y: 24, autoAlpha: 0, duration: 1 }, 0.35)
            .from("[data-line]", { yPercent: 115, rotation: 2, stagger: 0.13 }, 0.4)
            .fromTo(
              "[data-script]",
              { clipPath: "inset(-30% 100% -40% -5%)" },
              { clipPath: "inset(-30% -8% -40% -5%)", duration: 1.2, ease: "power2.inOut", clearProps: "clipPath" },
              0.55,
            )
            .from("[data-intro-up]", { y: 36, autoAlpha: 0, stagger: 0.12, duration: 1.3 }, 0.75)
            .from("[data-leaf]", { x: (i) => (i ? 160 : -160), scale: 0.6, autoAlpha: 0, duration: 2 }, 0.3)
            .fromTo(
              "[data-draw]",
              { strokeDasharray: 1, strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 0.9, stagger: 0.07, ease: "power2.inOut", clearProps: "all" },
              1.1,
            );
          onReveal = () => tl.play();
          window.addEventListener(INTRO_EVENT, onReveal, { once: true });
        }

        // Layers leave at different speeds as you scroll away.
        const away = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: SCRUB },
        });
        away
          .to("[data-away=disc]", { yPercent: 16, rotation: 24 }, 0)
          .to("[data-away=food]", { yPercent: 9, scale: 1.05 }, 0)
          .to("[data-away=copy]", { yPercent: 14 }, 0);

        const height = () => root.current?.offsetHeight ?? 0;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: SCRUB,
              invalidateOnRefresh: true,
            },
          })
          .to("[data-away=leaf-down]", { y: () => height() * 1.1 }, 0)
          .to("[data-away=leaf-up]", { y: () => height() * -0.5 }, 0)
          .to("[data-away=leaf-down] [data-leaf] > span", { rotation: 70 }, 0)
          .to("[data-away=leaf-up] [data-leaf] > span", { rotation: -70 }, 0);

        return () => {
          if (onReveal) window.removeEventListener(INTRO_EVENT, onReveal);
        };
      });

      // With a mouse, the layers lean gently towards the pointer.
      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const el = root.current;
        if (!el) return;
        const layers = gsap.utils.toArray<HTMLElement>("[data-lean]", el).map((node) => ({
          depth: Number(node.dataset.lean),
          x: gsap.quickTo(node, "x", { duration: 1.4, ease: "power3.out" }),
          y: gsap.quickTo(node, "y", { duration: 1.4, ease: "power3.out" }),
        }));
        const onMove = (event: PointerEvent) => {
          const dx = event.clientX / window.innerWidth - 0.5;
          const dy = event.clientY / window.innerHeight - 0.5;
          for (const { depth, x, y } of layers) {
            x(dx * depth);
            y(dy * depth);
          }
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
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
      className="hero-table relative overflow-clip lg:flex lg:h-[clamp(38rem,56vw,48rem)] lg:items-center"
    >
      {/* On scroll the left leaf sinks while the right one climbs. */}
      <div data-away="leaf-down" className="absolute top-0 left-0">
        <LeafSprig className="top-[25rem] -left-14 w-24 rotate-[120deg] blur-[2px] sm:-left-16 sm:w-32 lg:top-24 lg:-left-24 lg:w-42" />
      </div>
      <div data-away="leaf-up" className="absolute top-0 right-0">
        <LeafSprig className="top-22 -right-10 w-24 -rotate-[70deg] blur-[2px] sm:-right-14 sm:w-36 lg:top-40 lg:-right-18 lg:w-46" />
      </div>

      <div data-away="copy" className="wrap relative z-10 pt-28 sm:pt-32 lg:pt-24 lg:pb-6">
        <p
          data-label
          className="text-[0.8125rem] font-bold tracking-[0.12em] uppercase xs:tracking-[0.2em] lg:text-sm"
        >
          Street flavors × local favorites
        </p>
        <h1 className="display mt-4 text-[clamp(2.3rem,10.9vw,4.5rem)] leading-[0.98] lg:mt-6 lg:pl-3 lg:text-[clamp(3.1rem,4.65vw,4.2rem)]">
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
          <span className="relative -mt-[0.04em] -ml-[0.16em] block w-fit">
            <span
              data-script
              className="block origin-bottom-left -rotate-5 pr-[0.1em] font-script text-[1.85em] leading-[1.12] font-normal tracking-normal text-orange not-italic"
            >
              Happiness
            </span>
            <BrushUnderline className="absolute right-[2%] -bottom-[0.08em] h-[0.26em] w-[52%] -rotate-4" />
          </span>
        </h1>
        <p
          data-intro-up
          className="mt-6 max-w-[25rem] text-[1.0625rem] sm:text-lg sm:leading-[1.5]"
        >
          Momos, snacks, burgers and more, prepared fresh, loaded with flavor,
          and made for every food lover in Mathura.
        </p>
        <div data-intro-up className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-7">
          <ButtonLink href="#menu">Explore Menu</ButtonLink>
          <a href="#story" className="group flex min-h-14 items-center gap-3.5 font-bold">
            <span className="grid size-12 place-items-center rounded-full ring-2 ring-charcoal transition-[background-color,color,scale] duration-350 ease-out group-hover:scale-108 group-hover:bg-charcoal group-hover:text-white">
              <Play aria-hidden className="ml-0.5 size-4.5 fill-current" />
            </span>
            <span className="link-underline">Watch Our Story</span>
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-4 aspect-[4/3] w-[min(104vw,46rem)] max-sm:-ml-[2vw] lg:absolute lg:-right-[1.4vw] lg:bottom-0 lg:mt-0 lg:w-[min(58vw,51rem)]">
        <div data-disc className="absolute top-[1%] left-[13%] w-[67%]">
          <div data-away="disc">
            <Image src="/images/brush-disc.webp" alt="" width={1100} height={1100} sizes="(min-width: 1024px) 40vw, 70vw" preload className="h-auto w-full" />
          </div>
        </div>
        <Sparks className="absolute top-[7%] left-[6%] w-[7%]" />
        <div data-food className="absolute inset-0">
          <div data-lean="26" className="size-full">
            <div data-away="food" className="relative size-full origin-bottom">
              <Image
                data-hero-photo
                src="/images/hero-momos.webp"
                alt="Bamboo steamer with four steamed momos topped with chilli chutney, beside a bowl of red chutney"
                width={1280}
                height={960}
                sizes="(min-width: 1024px) 58vw, (min-width: 768px) 46rem, 104vw"
                preload
                fetchPriority="high"
                className="h-auto w-full"
              />
              {/* Branded onto the bamboo. Moves with the photo. */}
              <span aria-hidden className="absolute top-[60.5%] left-[36.5%] w-[26%] -rotate-1 text-center text-[clamp(1.5rem,5.6vw,2.6rem)] mix-blend-multiply opacity-80 lg:text-[clamp(1.6rem,3vw,2.7rem)]">
                <Wordmark tone="branded" />
              </span>
              {steam.map((position) => (
                <span key={position} aria-hidden className={`steam absolute aspect-[1/2] ${position}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
