import { MapPin } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { location } from "@/data/site";

export function Location() {
  return (
    <SectionReveal
      id="location"
      label="Coming soon in Mathura"
      className="relative overflow-clip pt-14 lg:pt-26"
    >
      <div className="wrap relative z-10">
        <p
          data-up
          className="inline-block rounded-full bg-charcoal px-5.5 py-2 text-[1.1875rem] font-bold text-white"
        >
          Coming soon
        </p>
        <h2 className="display mt-2 text-[clamp(3.5rem,15.6vw,9.5rem)] leading-none">
          <span className="line-mask">
            <span data-line className="block">
              In <span className="text-orange">Mathura</span>
            </span>
          </span>
        </h2>
        <p
          data-up
          className="subhead mt-3 flex items-center gap-2.5 text-[1.375rem] lg:mt-4 lg:text-[1.875rem]"
        >
          <MapPin aria-hidden className="size-[1.15em] text-orange" />
          {location.short}
        </p>
      </div>
      <div data-wipe className="-mt-4 sm:-mt-16 lg:-mt-[13.5vw] 2xl:-mt-52">
        <Image
          src="/images/mathura-location.webp"
          alt="Pen and ink illustration of a riverside ghat with temple spires, pavilions and boats"
          width={1536}
          height={864}
          sizes="(min-width: 1024px) 100vw, 195vw"
          className="mx-auto h-auto w-[195vw] max-w-none -translate-x-[25%] sm:w-[130vw] sm:-translate-x-[11.5%] lg:w-full lg:max-w-[100rem] lg:translate-x-0"
        />
      </div>
    </SectionReveal>
  );
}
