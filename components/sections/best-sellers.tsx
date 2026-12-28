import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { bestSellers } from "@/data/menu";

export function BestSellers() {
  return (
    <SectionReveal label="Best sellers" className="relative z-10 py-6 lg:py-8">
      <div className="panel-wrap">
        {/* The testimonials flow out from behind this panel. */}
        <div data-sauce-from className="overflow-hidden rounded-[2rem] bg-charcoal text-white lg:grid lg:h-76 lg:grid-cols-[14.5rem_1fr] xl:grid-cols-[19.5rem_1fr]">
          <div className="px-7 pt-9 lg:self-center lg:pt-0 lg:pr-0 lg:pl-9 xl:pl-15">
            <Eyebrow className="text-on-dark-muted">Our favourites</Eyebrow>
            <SectionHeading
              className="mt-3 lg:text-[3rem] xl:text-[3.75rem]"
              lines={[
                "Best",
                <span key="b" className="text-orange">
                  Sellers
                </span>,
              ]}
            />
            <a
              data-up
              href="#menu"
              aria-label="See the full menu"
              className="mt-4 ml-auto grid size-12 place-items-center rounded-full bg-white text-charcoal transition-[background-color,color,scale] duration-350 ease-out hover:scale-110 hover:bg-orange hover:text-white max-lg:hidden lg:mr-10"
            >
              <ArrowRight aria-hidden />
            </a>
          </div>
          <ul className="scroll-row flex max-lg:mt-7 max-lg:h-76 max-lg:pl-3 lg:-mr-10 lg:overflow-visible">
            {bestSellers.map(({ name, opens, image }) => (
              <li
                key={name}
                data-shutter
                className="shutter group relative -ml-[4.8rem] w-68 shrink-0 snap-start bg-orange transition-[flex-grow] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] first:ml-0 lg:w-auto lg:min-w-0 lg:shrink lg:grow lg:basis-0 lg:focus-within:grow-[1.5] lg:hover:grow-[1.5]"
              >
                <a
                  href={`#menu-${opens}`}
                  className="shutter absolute inset-0 left-1 overflow-hidden bg-charcoal outline-none"
                >
                  <span data-zoom className="absolute inset-0">
                    {/* Fixed width, so an opening panel uncovers more photo. */}
                    <span className="absolute inset-y-0 left-1/2 w-[max(100%,26rem)] -translate-x-1/2">
                      <span data-drift="4" className="absolute -inset-y-[8%] inset-x-0">
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="420px"
                          className="object-cover object-[50%_62%] transition-transform duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                        />
                      </span>
                    </span>
                  </span>
                  <span className="photo-shade absolute inset-0" />
                  <span className="subhead absolute bottom-5 left-9 text-[1.375rem] lg:max-xl:left-7 lg:max-xl:text-[1.0625rem] leading-tight whitespace-nowrap transition-transform duration-500 ease-out group-focus-within:translate-x-2 group-hover:translate-x-2">
                    {name}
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
