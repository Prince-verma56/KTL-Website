import { MapPin } from "lucide-react";
import Image from "next/image";
import { InkReveal } from "@/components/animations/ink-reveal";
import { SectionReveal } from "@/components/animations/section-reveal";
import { location } from "@/data/site";

export function Location() {
  return (
    <SectionReveal
      id="location"
      label="Coming soon in Mathura"
      start={62}
      speed={1.1}
      className="relative overflow-clip pt-14 lg:grid lg:grid-cols-[57%_1fr] lg:items-center lg:pt-14"
    >
      <div className="relative z-10 px-6 text-center max-lg:pb-2 lg:order-2 lg:pr-[max(1.5rem,5vw)] lg:pb-10 lg:pl-0">
        <p
          data-up
          className="inline-block rounded-full bg-orange-deep px-5.5 py-2 text-[1.1875rem] leading-tight font-bold tracking-[0.04em] text-white uppercase"
        >
          Coming soon
        </p>
        <h2 className="display mt-2 text-[clamp(3.5rem,15.6vw,6rem)] leading-none whitespace-nowrap lg:text-[clamp(4rem,6.7vw,6rem)]">
          <span className="line-mask">
            <span data-line className="block">
              In <span className="text-orange">Mathura</span>
            </span>
          </span>
        </h2>
        <div className="relative mx-auto mt-3 flex h-22 w-fit items-end justify-center pl-32 sm:pl-44">
          <svg viewBox="0 0 170 70" aria-hidden className="absolute bottom-1 left-4 w-30 fill-none stroke-charcoal sm:w-40" strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round">
            <path data-ink d="M6 34C30 74 100 72 164 58" className="ink" />
          </svg>
          <MapPin data-drop aria-hidden className="absolute top-0 left-0 size-8 fill-orange text-white" />
          <p className="flex items-center gap-2 pb-2 text-lg font-bold sm:text-xl">
            <MapPin data-drop aria-hidden className="size-8 shrink-0 fill-orange text-white" />
            <span data-up>{location.short}</span>
          </p>
        </div>
      </div>
      <div className="lg:order-1 lg:-ml-6">
        <InkReveal className="w-[130vw] -translate-x-[11.5%] lg:w-full lg:translate-x-0">
          <Image
            src="/images/mathura-location.webp"
            alt="Pen and ink illustration of a riverside ghat with temple spires, pavilions and boats"
            width={1536}
            height={864}
            sizes="(min-width: 1024px) 60vw, 130vw"
            loading="eager"
            className="h-auto w-full mix-blend-multiply"
          />
        </InkReveal>
      </div>
    </SectionReveal>
  );
}
