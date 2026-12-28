import { ChefHat, Heart, Leaf } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { Dash, LeafSprig, TornPaper } from "@/components/ui/doodles";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";

const values = [
  { icon: Leaf, text: ["Freshly", "Prepared"] },
  { icon: ChefHat, text: ["Hygienic", "& Safe"] },
  { icon: Heart, text: ["Loved by", "Foodies"] },
];

export function OurStory() {
  return (
    <SectionReveal id="story" label="Our story" className="relative overflow-clip py-14 lg:py-18">
      <LeafSprig drift={35} className="top-[52%] -left-16 w-44 rotate-[70deg] blur-[2px] max-lg:hidden" />
      <div className="wrap">
        <div className="relative lg:grid lg:grid-cols-[48%_1fr] lg:items-center">
          <TornPaper className="-inset-x-4 top-30 -bottom-4 lg:-inset-y-3 lg:right-0 lg:left-[30%]" />

          <div className="relative lg:-ml-6">
            <div data-bloom className="bloom group relative h-70 -rotate-1 overflow-hidden rounded-[2.25rem] sm:h-105 lg:h-90 lg:rounded-[2.75rem]">
              <div data-zoom className="absolute inset-0">
                <div data-drift="5" className="absolute -inset-y-[8%] inset-x-0">
                  <Image
                    src="/images/story-kitchen.webp"
                    alt="Gloved hands pleating a momo beside a row of freshly folded ones"
                    fill
                    sizes="(min-width: 1024px) 48vw, 92vw"
                    className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
            <span data-drop aria-hidden className="absolute -top-4 left-7 block h-8 w-32 -rotate-2 bg-tape [clip-path:polygon(0_0,3%_20%,0_40%,3%_60%,0_80%,3%_100%,97%_100%,100%_80%,97%_60%,100%_40%,97%_20%,100%_0)]" />
          </div>

          <div className="relative px-3 pt-9 pb-8 sm:px-6 lg:py-9 lg:pr-20 lg:pl-14">
            <Eyebrow className="flex items-center gap-3">
              Our story <Dash />
            </Eyebrow>
            <SectionHeading
              className="mt-3 lg:max-xl:text-[2.6rem]"
              lines={[
                "More Than Just",
                <span key="b" className="text-orange">
                  Street Food
                </span>,
              ]}
            />
            <p data-up className="mt-4 max-w-[33rem] sm:text-lg sm:leading-[1.5]">
              KTL Bite’s is a local food brand from Mathura, serving hot, fresh,
              and tasty bites with a street-style twist. Simple food, bold
              flavours, and a whole lot of love.
            </p>
            <ul className="mt-6 grid grid-cols-3 divide-x divide-line max-xs:grid-cols-1 max-xs:gap-3 max-xs:divide-x-0">
              {values.map(({ icon: Icon, text }) => (
                <li
                  key={text[0]}
                  data-up
                  className="group flex items-center gap-3 px-3 leading-[1.2] font-bold first:pl-0 last:pr-0 max-sm:flex-col max-sm:items-start max-sm:text-[0.9375rem] lg:max-xl:flex-col lg:max-xl:items-start max-xs:flex-row! max-xs:items-center! max-xs:px-0 xl:px-5"
                >
                  <Icon aria-hidden strokeWidth={1.7} className="size-9 shrink-0 text-orange transition-transform duration-500 ease-out group-hover:-rotate-8 group-hover:scale-110" />
                  <span>
                    {text[0]} <br className="max-xs:hidden" />
                    {text[1]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
