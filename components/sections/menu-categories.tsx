"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { CurvedArrow, Dash, Sparks } from "@/components/ui/doodles";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { showcase } from "@/data/menu";

const tilts = ["-rotate-4", "-rotate-3", "-rotate-4", "-rotate-3", "-rotate-4"];

export function MenuCategories() {
  const [active, setActive] = useState(0);

  return (
    <SectionReveal label="Menu categories" className="relative overflow-clip py-14 lg:py-16">
      <div className="lg:wrap lg:grid lg:grid-cols-[14rem_1fr] xl:grid-cols-[18.5rem_1fr] lg:items-center lg:gap-8">
        <div className="max-lg:wrap">
          <Eyebrow className="flex items-center gap-3">
            <Dash /> Explore
          </Eyebrow>
          <SectionHeading
            className="mt-4 whitespace-nowrap lg:text-[2.75rem] xl:text-[3.6rem]"
            lines={[
              "What’s on",
              <>
                the <span className="text-orange">Menu?</span>
              </>,
            ]}
          />
          <CurvedArrow className="mt-5 ml-auto w-28 -rotate-6 max-lg:hidden" />
        </div>
        <div className="relative">
          <Sparks className="absolute -top-1 left-[22.5%] z-20 w-8 rotate-60 max-lg:hidden" />
          <ul className="scroll-row flex gap-4 px-[clamp(1.5rem,5.55vw,5rem)] pt-10 pb-8 lg:gap-3.5 lg:overflow-visible lg:px-0">
            {showcase.map(({ name, opens, image }, i) => (
              <li
                key={name}
                data-deal
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-active={active === i || undefined}
                className="group/card relative w-44 shrink-0 snap-start sm:w-52 lg:w-auto lg:min-w-0 lg:flex-1 lg:shrink data-active:z-10"
              >
                <a
                  href={`#menu-${opens}`}
                  className={`relative block h-60 overflow-hidden rounded-3xl bg-charcoal text-white transition-[scale,translate,rotate,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-68 lg:h-62 ${tilts[i]} group-data-active/card:-translate-y-2 group-data-active/card:scale-108 group-data-active/card:-rotate-6 group-data-active/card:shadow-[0_18px_34px_rgb(233_75_0/0.24)]`}
                >
                  {/* Counter-rotated, so the food stays level in a tilted card. */}
                  <span className="absolute -inset-[8%] rotate-4">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 300px, 260px"
                      className="object-cover object-[50%_72%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-active/card:scale-110"
                    />
                  </span>
                  <span className="photo-shade absolute inset-0" />
                  <span className="absolute inset-0 rounded-3xl bg-linear-to-t from-orange via-orange/55 via-22% to-transparent to-50% opacity-0 ring-3 ring-orange transition-opacity duration-700 ring-inset group-data-active/card:opacity-100" />
                  <span className="subhead absolute bottom-5 left-5 text-[1.5rem] leading-tight">
                    {name}
                  </span>
                  <span className="absolute right-4 bottom-4 grid size-10 lg:max-xl:top-4 lg:max-xl:bottom-auto translate-x-3 scale-60 place-items-center rounded-full bg-white text-charcoal opacity-0 transition-[opacity,scale,translate] duration-500 ease-out group-data-active/card:translate-x-0 group-data-active/card:scale-100 group-data-active/card:opacity-100">
                    <ArrowRight aria-hidden className="size-5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionReveal>
  );
}
