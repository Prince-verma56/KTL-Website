"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { showcase } from "@/data/menu";

export function MenuCategories() {
  const [active, setActive] = useState(0);

  return (
    <SectionReveal label="Menu categories" className="py-16 sm:py-20 lg:py-26">
      <div className="wrap">
        <SectionHeading
          className="lg:[&>span]:inline-block"
          lines={[
            "What’s on",
            <>
              the <span className="text-orange">Menu?</span>
            </>,
          ]}
        />
      </div>
      <ul className="scroll-row wrap mt-8 flex gap-3 py-1 lg:mt-10 lg:gap-4 lg:overflow-visible">
        {showcase.map(({ name, opens, image }, i) => (
          <li
            key={name}
            data-side
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            data-active={active === i || undefined}
            className="group/card shrink-0 snap-start transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] first:w-58 not-first:w-45 sm:first:w-70 sm:not-first:w-50 lg:w-auto! lg:shrink lg:grow lg:basis-0 lg:data-active:grow-[1.85]"
          >
            <a
              href={`#menu-${opens}`}
              className="group relative block h-73 overflow-hidden rounded-[1.75rem] bg-charcoal text-white sm:h-88 lg:h-115"
            >
              {/* Fixed width, so the photo is uncovered instead of stretched. */}
              <span className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:w-[max(24rem,100%)]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, 280px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </span>
              <span className="photo-shade absolute inset-0" />
              <span className="subhead absolute bottom-6 left-5 text-[1.625rem] leading-tight transition-transform duration-300 ease-out group-hover:translate-x-1 lg:left-6 lg:text-[1.875rem]">
                {name}
              </span>
              <span className="absolute right-5 bottom-5 hidden size-12 place-items-center rounded-full bg-orange transition-[opacity,scale] duration-300 ease-out group-first/card:grid lg:grid lg:scale-75 lg:opacity-0 lg:group-data-active/card:scale-100 lg:group-data-active/card:opacity-100">
                <ArrowRight aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </SectionReveal>
  );
}
