"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { instagram } from "@/data/site";
import { invitations, sampleTestimonials, testimonials } from "@/data/testimonials";
import { sauceShape } from "@/lib/drips";
import { gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";

const isSample = testimonials.length === 0 && process.env.NODE_ENV === "development";
const reviews = isSample ? sampleTestimonials : testimonials;

const tilts = ["-rotate-2", "rotate-1", "-rotate-1"];

function Card({ index, image, children }: { index: number; image: string; children: ReactNode }) {
  return (
    <li data-card className="w-74 shrink-0 snap-center lg:w-auto lg:shrink">
      <div
        className={`group relative flex h-full flex-col rounded-3xl bg-white p-6 text-charcoal transition-[rotate,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 lg:p-7 ${tilts[index % 3]}`}
      >
        {/* The border is traced around the card as it lands. */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none stroke-orange">
          <rect data-trace pathLength={1} width="100%" height="100%" rx="24" strokeWidth="4" />
        </svg>
        <div className="relative mb-5 size-18 overflow-hidden rounded-full ring-4 ring-orange-soft">
          <Image src={image} alt="" fill sizes="80px" className="object-cover object-[50%_70%] transition-transform duration-700 ease-out group-hover:scale-115" />
        </div>
        {children}
      </div>
    </li>
  );
}

/**
 * The Best Sellers panel melts into this section: its whole lower edge starts to
 * run, drips stretch down the page, and the sauce becomes the reviews' backdrop.
 */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        const view = el?.querySelector<HTMLElement>("[data-view]");
        const gloss = el?.querySelector<SVGPathElement>("[data-gloss]");
        const shine = el?.querySelector<SVGPathElement>("[data-shine]");
        const panel = document.querySelector<HTMLElement>("[data-sauce-from]");
        if (!el || !view || !gloss || !shine || !panel) return;

        const state = { flow: 0 };
        let size = { width: 0, height: 0, inset: 0, tuck: 0 };
        const draw = () => {
          const { flow } = state;
          if (flow >= 1) {
            view.style.clipPath = "none";
            gloss.setAttribute("d", "");
            shine.setAttribute("d", "");
            return;
          }
          const dark = sauceShape(flow, size);
          view.style.clipPath = `polygon(${dark.points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
          const lead = sauceShape(flow, { ...size, lead: Math.min(64, size.width * 0.06) });
          gloss.setAttribute("d", `M${lead.points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`);
          shine.setAttribute(
            "d",
            lead.tips
              .filter(({ length }) => length > 14)
              .map(({ x, y, length }) => `M${x.toFixed(1)} ${(y - length).toFixed(1)}V${(y - 8).toFixed(1)}`)
              .join(""),
          );
        };
        const measure = () => {
          const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
          size = {
            width: view.clientWidth,
            height: view.clientHeight,
            inset: panel.getBoundingClientRect().left,
            tuck: 2.5 * rem,
          };
          draw();
        };

        // On small screens the cards sit in a snapping row, so the row moves as one.
        const wide = window.innerWidth >= 1024;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "bottom bottom",
              scrub: SCRUB,
              onRefresh: measure,
            },
          })
          // Full just as the section reaches the top of the screen.
          .to(state, { flow: 1, duration: 0.3, onUpdate: draw }, 0)
          .from("[data-photo]", { opacity: 0, duration: 0.17, ease: "sine.inOut" }, 0.1)
          .from("[data-photo]", { scale: 1.25, yPercent: -7, duration: 0.6, ease: "power2.out" }, 0.1)
          .fromTo("[data-shade]", { opacity: 0.35 }, { opacity: 0.45, duration: 0.14 }, 0.16)
          .from("[data-story]", { yPercent: 120, rotation: 3, stagger: 0.06, duration: 0.13, ease: "power3.out" }, 0.23)
          .to("[data-story]", { yPercent: -120, stagger: 0.03, duration: 0.1, ease: "power2.in" }, 0.46)
          .to("[data-shade]", { opacity: 0.8, duration: 0.14 }, 0.48)
          .from("[data-rise]", { y: 60, opacity: 0, stagger: 0.04, duration: 0.14, ease: "power2.out" }, 0.58)
          .from(
            wide ? "[data-card]" : "[data-cards]",
            { ...(wide ? { y: "80svh", rotation: (i: number) => [-16, 9, 18][i % 3] } : { x: "110vw" }), stagger: 0.06, duration: 0.26, ease: "power3.out" },
            0.59,
          )
          .fromTo(
            "[data-trace]",
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, stagger: 0.04, duration: 0.2, ease: "power1.inOut" },
            0.73,
          )
          // Rounded like the other panels as it leaves.
          .from(view, { borderRadius: 0, duration: 0.08 }, 0.95);

        // Reaching the button with the keyboard opens the section.
        const onFocus = () => {
          const end = el.offsetTop + el.offsetHeight - window.innerHeight;
          if (window.scrollY < end - window.innerHeight * 0.4) window.scrollTo({ top: end });
        };
        view.addEventListener("focusin", onFocus);
        return () => {
          view.removeEventListener("focusin", onFocus);
          view.removeAttribute("style");
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="testimonials-title" className="pour relative">
      <div className="sticky top-0 h-svh min-h-160 overflow-clip">
        {/* Glossy chutney running just ahead of the dark sauce. */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
          <defs>
            <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#c92d10" />
              <stop offset="1" stopColor="#f45a0a" />
            </linearGradient>
          </defs>
          <path data-gloss fill="url(#gloss)" />
          <path data-shine className="fill-none stroke-white/60" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div data-view className="pour-view absolute inset-0 overflow-hidden rounded-b-[2rem] bg-charcoal text-white lg:rounded-b-[3rem]">
          <div data-photo className="absolute inset-0">
            <Image src="/images/gallery-04.webp" alt="" fill sizes="100vw" className="object-cover object-[60%_60%]" />
          </div>
          <div data-shade className="absolute inset-0 bg-charcoal opacity-80" />

          <p aria-hidden className="pour-story display wrap absolute inset-0 content-center text-[clamp(3rem,13.5vw,5rem)] leading-[1.02] lg:text-[clamp(5rem,9vw,10rem)]">
            <span className="line-mask">
              <span data-story className="block">
                One bite,
              </span>
            </span>
            <span className="line-mask">
              <span data-story className="block text-orange">
                and word gets around.
              </span>
            </span>
          </p>

          <div className="relative flex h-full flex-col justify-center gap-4 pt-20 pb-4 sm:gap-6 lg:gap-9">
            <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
              <h2 id="testimonials-title" data-rise className="display text-section">
                Word on the <span className="text-orange">Street</span>
              </h2>
              <p data-rise className="max-w-[26rem] sm:text-lg sm:leading-[1.5]">
                {reviews.length
                  ? "Straight from the people who finished the plate."
                  : "Be one of the first to tell Mathura how it tasted."}
              </p>
            </div>

            <ul data-cards className="scroll-row flex gap-4 px-[clamp(1.5rem,5.55vw,5rem)] py-4 lg:mx-auto lg:grid lg:w-full lg:max-w-360 lg:grid-cols-3 lg:gap-7 lg:overflow-visible">
              {reviews.length
                ? reviews.slice(0, 3).map(({ quote, name, dish, image }, i) => (
                    <Card key={i} index={i} image={image}>
                      <blockquote className="grow text-[1.0625rem] leading-normal lg:text-lg">
                        “{quote}”
                      </blockquote>
                      <p className="mt-5 border-t border-line pt-4 leading-snug">
                        <span className="block font-bold">{name}</span>
                        <span className="text-muted">{dish}</span>
                      </p>
                      {isSample && (
                        <span className="absolute top-7 right-6 rounded-full bg-charcoal px-3 py-1 text-[0.8125rem] font-bold text-white">
                          Sample
                        </span>
                      )}
                    </Card>
                  ))
                : invitations.map(({ title, text, image }, i) => (
                    <Card key={title} index={i} image={image}>
                      <h3 className="subhead text-[1.5rem] leading-tight">{title}</h3>
                      <p className="mt-2.5 text-[1.0625rem] leading-normal">{text}</p>
                    </Card>
                  ))}
            </ul>

            <div data-rise className="wrap">
              <ButtonLink href={instagram.url} target="_blank" rel="noopener noreferrer">
                Tell us @ktlbites
                <span className="sr-only"> on Instagram (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
