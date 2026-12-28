"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Fragment, useRef, type CSSProperties } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPrice, menu, type MenuCategory } from "@/data/menu";
import { EASE_OUT, gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";

const strips = [
  "bg-orange-deep text-white",
  "bg-charcoal text-white",
  "bg-orange-soft text-charcoal",
  "bg-orange text-charcoal",
];

export function MenuExperience() {
  return (
    <SectionReveal
      id="menu"
      label="Menu and prices"
      className="relative pt-14 pb-6 lg:pt-16"
    >
      <div className="wrap">
        <div className="gap-x-12 lg:grid lg:grid-cols-[43.4%_1fr] lg:items-end">
          <SectionHeading
            lines={[
              "The KTL Menu",
              <span key="b" className="text-orange">
                Experience
              </span>,
            ]}
          />
          <p data-up className="mt-4 text-[1.1875rem] leading-snug font-bold lg:pb-2">
            Just scroll. Each category lands on the last one, and you can tap any
            title to go back to it.
          </p>
        </div>
        <MenuStack />
      </div>
    </SectionReveal>
  );
}

/**
 * One card per category. Each sticks below the navbar and the next one slides
 * over it, leaving the title strips visible. The sticking is plain CSS (see
 * .menu-card in globals.css); GSAP only adds the tilt, depth and photo zoom.
 */
function MenuStack() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const all = gsap.utils.selector(root);
        // The marks stay in the page flow, so they give steady scroll positions
        // while the cards themselves are stuck.
        const marks = all("[data-mark]");
        const cards = all("[data-card]");
        const last = cards.length - 1;
        const landed = (i: number) => () =>
          `top ${parseFloat(getComputedStyle(cards[i].parentElement!).top) || 80}px`;

        cards.forEach((card, i) => {
          const pick = gsap.utils.selector(card);
          const arrive = {
            trigger: marks[i],
            start: "top bottom",
            end: landed(i),
            scrub: SCRUB,
            invalidateOnRefresh: true,
          };
          gsap.from(pick("[data-photo]"), { scale: 1.35, ease: "none", scrollTrigger: arrive });
          if (i > 0)
            gsap.from(card, {
              rotation: i % 2 ? 2.5 : -2.5,
              ease: "power1.in",
              scrollTrigger: { ...arrive },
            });
          // Covered cards step back, so the pile gets some depth.
          if (i < last)
            gsap.to(card, {
              scale: 1 - (last - i) * 0.022,
              ease: "none",
              scrollTrigger: {
                trigger: marks[i + 1],
                start: "top bottom",
                endTrigger: marks[last],
                end: landed(last),
                scrub: SCRUB,
                invalidateOnRefresh: true,
              },
            });
          gsap
            .timeline({
              defaults: { ease: EASE_OUT, duration: 0.9, clearProps: "all" },
              scrollTrigger: { trigger: marks[i], start: "top 60%", once: true },
            })
            .from(pick("[data-name]"), { y: 18, autoAlpha: 0, stagger: 0.07 }, 0)
            .from(pick("[data-price]"), { x: 16, autoAlpha: 0, stagger: 0.04 }, 0.12);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="menu-stack mt-8 lg:mt-10">
      {menu.map((category, i) => {
        const { id, name, image, items } = category;
        const place = { "--i": i } as CSSProperties;
        const from = Math.min(...items.flatMap(({ prices }) => prices));
        return (
          <Fragment key={id}>
            <span id={`menu-${id}`} data-mark aria-hidden className="menu-mark" style={place} />
            <article className="menu-card" style={place} aria-labelledby={`title-${id}`}>
              <div
                data-card
                className="flex min-h-[inherit] origin-top flex-col overflow-clip rounded-3xl bg-white shadow-[0_-6px_30px_rgb(23_21_19/0.14)]"
              >
                <h3 id={`title-${id}`} className={`menu-strip ${strips[i % strips.length]}`}>
                  <a
                    href={`#menu-${id}`}
                    className="group/strip flex h-(--strip) items-center justify-between gap-4 px-5 -outline-offset-4 lg:px-9"
                  >
                    <span className="display text-[1.625rem] leading-none transition-transform duration-350 ease-out group-hover/strip:translate-x-2 lg:text-[2.25rem]">
                      {name}
                    </span>
                    <span className="font-sans text-base font-semibold whitespace-nowrap lg:text-[1.1875rem]">
                      from {formatPrice(from)}
                    </span>
                  </a>
                </h3>
                <div className="flex flex-1 flex-col lg:grid lg:grid-cols-2">
                  <div
                    className={`menu-photo relative flex-1 overflow-clip bg-charcoal ${i % 2 ? "lg:order-last" : ""}`}
                  >
                    <div data-photo className="absolute inset-0">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 46vw, 92vw"
                        className="object-cover object-[50%_70%]"
                      />
                    </div>
                  </div>
                  <div className="px-5 pt-2 pb-4 lg:self-center lg:px-[clamp(2rem,4vw,4rem)] lg:py-5">
                    <PriceTable category={category} />
                  </div>
                </div>
              </div>
            </article>
          </Fragment>
        );
      })}
      {/* Holds the finished pile for a moment before the page moves on. */}
      <div aria-hidden className="menu-rest" />
    </div>
  );
}

function PriceTable({ category }: { category: MenuCategory }) {
  const { columns, items, name, note } = category;
  const width = Math.max(...items.map(({ prices }) => prices.length));

  return (
    <>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          {name} prices. {note}
        </caption>
        <thead className={columns ? "text-[0.9375rem] text-muted lg:text-base" : "sr-only"}>
          <tr>
            <th scope="col" className="font-semibold">
              <span className="sr-only">Dish</span>
            </th>
            {Array.from({ length: width }, (_, i) => (
              <th key={i} scope="col" className="pt-2 pb-1.5 text-right font-semibold">
                {columns?.[i] ?? `Price ${i + 1}`}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.name}
              className="group/row relative border-b border-line text-[1.0625rem] xs:text-[1.1875rem] lg:text-[1.5rem]"
            >
              <th scope="row" className="menu-cell relative pr-2 leading-tight font-semibold">
                <span
                  aria-hidden
                  className="absolute inset-y-3 left-0 w-1 origin-bottom scale-y-0 bg-orange transition-transform duration-250 ease-out group-hover/row:scale-y-100"
                />
                <span data-name className="inline-block">
                  <span className="inline-flex items-center gap-3 transition-[translate,color] duration-250 ease-out group-hover/row:translate-x-4 group-hover/row:text-orange-deep">
                    {item.name}
                    <ArrowRight
                      aria-hidden
                      className="hidden size-5 -translate-x-2 opacity-0 transition-[translate,opacity] duration-250 ease-out group-hover/row:translate-x-0 group-hover/row:opacity-100 xl:block"
                    />
                  </span>
                </span>
              </th>
              {Array.from({ length: width }, (_, i) => {
                // A single price sits in the last column, as on the poster.
                const price = item.prices[i - (width - item.prices.length)];
                return (
                  <td
                    key={i}
                    className="menu-cell w-16 text-right font-bold whitespace-nowrap tabular-nums sm:w-24 lg:w-27"
                  >
                    {price !== undefined && (
                      <span data-price className="inline-block">
                        {formatPrice(price, item.unit)}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[0.9375rem] font-medium text-muted">{note}</p>
    </>
  );
}
