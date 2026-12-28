"use client";

import { ArrowRight, Minus, Plus } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  formatPrice,
  menu,
  type MenuCategory,
  type MenuCategoryId,
} from "@/data/menu";
import {
  EASE_IN_OUT,
  EASE_OUT,
  gsap,
  MOTION_OK,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

const HASH = "#menu-";

function categoryFromHash(hash: string) {
  return menu.find(({ id }) => hash === HASH + id)?.id;
}

export function MenuExperience() {
  const [active, setActive] = useState<MenuCategoryId>("momos");

  // Any link to #menu-snacks, anywhere on the page, opens that category.
  useEffect(() => {
    const open = (hash: string) => {
      const id = categoryFromHash(hash);
      if (id) setActive(id);
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>(
        `a[href^="${HASH}"]`,
      );
      if (link) open(link.hash);
    };
    const onHash = () => open(window.location.hash);
    onHash();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <SectionReveal
      id="menu"
      label="Menu and prices"
      className="relative py-14 lg:py-16"
    >
      {menu.map(({ id }) => (
        <span key={id} id={`menu-${id}`} aria-hidden className="absolute top-0" />
      ))}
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
            <span className="lg:hidden">Tap a category to see dishes and prices.</span>
            <span className="max-lg:hidden">Pick a tab. Every dish and price is right here.</span>
          </p>
        </div>
        <MenuSheet active={active} onSelect={setActive} />
        <MenuFolds active={active} />
      </div>
    </SectionReveal>
  );
}

/* Desktop: an open menu with index tabs, photo on the left, prices on the right. */
function MenuSheet({
  active,
  onSelect,
}: {
  active: MenuCategoryId;
  onSelect: (id: MenuCategoryId) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const shown = useRef(active);

  // The gatefold cover opens once, when the menu scrolls into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 64rem)`, () => {
        const sheet = root.current?.querySelector("[data-sheet]");
        if (!sheet || sheet.getBoundingClientRect().top < window.innerHeight * 0.76)
          return;
        gsap.set("[data-cover]", { display: "flex" });
        const tl = gsap
          .timeline({ paused: true })
          .to("[data-cover=left]", { rotationY: -104, duration: 1.7, ease: EASE_IN_OUT })
          .to("[data-cover=right]", { rotationY: 104, duration: 1.7, ease: EASE_IN_OUT }, 0)
          .set("[data-cover]", { display: "none" });
        ScrollTrigger.create({
          trigger: sheet,
          start: "top 76%",
          once: true,
          onEnter: () => tl.play(),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Category change: photo wipes in, rows follow, prices settle last.
  useGSAP(
    () => {
      const previous = shown.current;
      if (previous === active) return;
      shown.current = active;
      if (!window.matchMedia(MOTION_OK).matches) return;

      const next = `[data-photo=${active}]`;
      const last = `[data-photo=${previous}]`;
      const panel = `[data-panel=${active}]`;
      gsap.killTweensOf("[data-photo]");
      gsap.set("[data-photo]", { clearProps: "all" });
      gsap
        .timeline()
        .set(last, { visibility: "visible", zIndex: 1 })
        .set(next, { zIndex: 2 })
        .fromTo(
          next,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: EASE_IN_OUT },
          0,
        )
        .from(`${next} img`, { scale: 1.3, duration: 1.4, ease: EASE_OUT, clearProps: "transform" }, 0)
        .to(last, { scale: 1.12, xPercent: 8, duration: 1, ease: EASE_IN_OUT }, 0)
        .set("[data-photo]", { clearProps: "all" })
        .from(`${panel} [data-title]`, { yPercent: 105, duration: 0.9, ease: EASE_OUT }, 0.1)
        .from(`${panel} [data-name]`, { y: 16, autoAlpha: 0, stagger: 0.06, duration: 0.8, ease: EASE_OUT, clearProps: "all" }, 0.18)
        .from(`${panel} [data-price]`, { x: 14, autoAlpha: 0, stagger: 0.04, duration: 0.8, ease: EASE_OUT, clearProps: "all" }, 0.28);
    },
    { scope: root, dependencies: [active] },
  );

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: menu.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const { id } = menu[(moves[event.key] + menu.length) % menu.length];
    onSelect(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="mt-10 hidden lg:block">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="ml-[46.5%] flex items-end gap-1.5"
        >
          {menu.map(({ id, name }, i) => {
            const selected = id === active;
            return (
              <button
                key={id}
                id={`tab-${id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelect(id)}
                onKeyDown={(event) => onKeyDown(event, i)}
                className={`subhead relative rounded-t-2xl px-4 pb-4 text-[1.1875rem] xl:text-[1.375rem] leading-tight whitespace-nowrap transition-[color,background-color,padding] duration-300 ease-out focus-visible:z-10 xl:px-7.5 ${
                  selected
                    ? "pt-5 text-white"
                    : "bg-line pt-4 text-charcoal hover:bg-orange-soft hover:pt-5"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="menu-tab"
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 -bottom-px rounded-t-2xl bg-orange-deep"
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </div>

        <div
          data-sheet
          className="relative grid min-h-140 grid-cols-[43.4%_1fr] overflow-hidden rounded-3xl bg-white text-charcoal shadow-paper perspective-[1800px]"
        >
          <div className="relative overflow-hidden bg-charcoal">
            {menu.map(({ id, image }) => (
              <div
                key={id}
                data-photo={id}
                className={`absolute inset-0 ${id === active ? "" : "invisible"}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 43vw, 1px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="relative py-12 pr-14 pl-[clamp(2.5rem,5vw,4.5rem)] before:absolute before:inset-y-0 before:left-0 before:w-11 before:bg-linear-to-r before:from-charcoal/18 before:to-transparent">
            {menu.map((category) => (
              <div
                key={category.id}
                id={`panel-${category.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${category.id}`}
                data-panel={category.id}
                hidden={category.id !== active}
              >
                <h3 className="display overflow-clip pb-2 text-[4rem] leading-none">
                  <span data-title className="block">
                    {category.name}
                  </span>
                </h3>
                <PriceTable category={category} />
              </div>
            ))}
          </div>

          <Cover side="left">KTL</Cover>
          <Cover side="right">Bite’s</Cover>
        </div>
      </div>
    </MotionConfig>
  );
}

function Cover({ side, children }: { side: "left" | "right"; children: ReactNode }) {
  return (
    <div
      data-cover={side}
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 z-10 hidden w-1/2 items-center border-orange-deep bg-orange font-display text-[9rem] leading-none font-black tracking-tight italic backface-hidden ${
        side === "left"
          ? "left-0 origin-left justify-end border-r pr-6 text-charcoal"
          : "right-0 origin-right justify-start border-l pl-6 text-white"
      }`}
    >
      {children}
    </div>
  );
}

/* Phones and tablets: a native accordion, one category open at a time. */
function MenuFolds({ active }: { active: MenuCategoryId }) {
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (active === "momos") return;
    }
    const fold = root.current?.querySelector<HTMLDetailsElement>(
      `[data-fold=${active}]`,
    );
    if (fold) fold.open = true;
  }, [active]);

  return (
    <div ref={root} className="mt-8 space-y-2.5 lg:hidden">
      {menu.map((category, i) => (
        <details
          key={category.id}
          name="ktl-menu"
          data-fold={category.id}
          open={i === 0}
          className="menu-fold group overflow-hidden rounded-2xl bg-line transition-colors duration-500 open:bg-white open:shadow-paper"
        >
          <summary className="subhead flex min-h-16 list-none items-center justify-between px-5 text-[1.375rem] -outline-offset-4 active:opacity-80">
            {category.name}
            <Plus aria-hidden className="group-open:hidden" />
            <Minus aria-hidden className="hidden group-open:block" />
          </summary>
          <div className="relative h-55 sm:h-95">
            <Image
              src={category.image.src}
              alt={category.image.alt}
              fill
              sizes="(min-width: 1024px) 1px, 92vw"
              className="object-cover object-[50%_70%]"
            />
          </div>
          <div className="px-4 pt-3 pb-5 sm:px-6">
            <PriceTable category={category} />
          </div>
        </details>
      ))}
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
              className="group/row relative border-b border-line text-[1.0625rem] xs:text-[1.1875rem] lg:text-[1.375rem]"
            >
              <th scope="row" className="relative py-3.5 pr-2 leading-tight font-semibold lg:py-4">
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
                    className="w-16 py-3.5 text-right font-bold whitespace-nowrap tabular-nums sm:w-24 lg:w-27"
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
      <p className="mt-4 text-[0.9375rem] font-medium text-muted lg:mt-5">{note}</p>
    </>
  );
}
