import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { bestSellers } from "@/data/menu";

export function BestSellers() {
  return (
    <SectionReveal
      label="Best sellers"
      className="bg-charcoal py-16 text-white sm:py-20 lg:py-25"
    >
      <div className="wrap">
        <Eyebrow className="text-on-dark-muted">Our favourites</Eyebrow>
        <SectionHeading
          className="mt-3"
          lines={[
            <>
              Best <span className="text-orange">Sellers</span>
            </>,
          ]}
        />
      </div>
      <ul className="scroll-row wrap mt-8 flex lg:mt-14 lg:overflow-visible">
        {bestSellers.map(({ name, opens, image }) => (
          <li
            key={name}
            data-wipe="up"
            className="-ml-[3.9rem] w-70 shrink-0 snap-start first:ml-0 sm:-ml-[4.6rem] sm:w-85 lg:-ml-[6.25%] lg:w-[29.6875%]"
          >
            <a
              href={`#menu-${opens}`}
              className="seller-panel group relative block aspect-[19/28] overflow-hidden outline-none"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 27vw, 340px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
              />
              <span className="photo-shade absolute inset-0 transition-opacity duration-300 group-hover:opacity-85" />
              <span className="absolute bottom-[8%] left-[10.5%]">
                <span className="mb-2.5 ml-1 block h-1 w-16 origin-left scale-x-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                <span className="subhead flex items-center gap-2 text-[1.375rem] leading-tight whitespace-nowrap transition-transform duration-300 ease-out group-hover:translate-x-2 group-focus-visible:translate-x-2 lg:text-[clamp(1.25rem,1.95vw,1.875rem)]">
                  {name}
                  <ArrowRight
                    aria-hidden
                    className="size-6 -translate-x-2 text-orange opacity-0 transition-[translate,opacity] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </SectionReveal>
  );
}
