import { ChefHat, Heart, Leaf } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";

const values = [
  { icon: Leaf, text: "Freshly Prepared" },
  { icon: ChefHat, text: "Hygienic & Safe" },
  { icon: Heart, text: "Loved by Foodies" },
];

export function OurStory() {
  return (
    <SectionReveal
      id="story"
      label="Our story"
      className="bg-white lg:grid lg:grid-cols-[57%_1fr] lg:items-center lg:py-25"
    >
      <div data-wipe>
        <div className="story-photo group relative h-75 overflow-hidden sm:h-115 lg:h-165">
          <Image
            src="/images/story-kitchen.webp"
            alt="Gloved hands pleating a momo beside a row of freshly folded ones"
            fill
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="px-6 pt-9 pb-14 sm:px-10 lg:max-w-140 lg:py-0 lg:pr-[max(1.5rem,5vw)] lg:pl-11">
        <Eyebrow>Our story</Eyebrow>
        <SectionHeading
          className="mt-3 lg:text-[clamp(2.75rem,4.4vw,4rem)]"
          lines={[
            "More Than Just",
            <span key="b" className="text-orange">
              Street Food
            </span>,
          ]}
        />
        <p data-up className="mt-5 max-w-[37.5rem] text-muted sm:text-xl sm:leading-[1.55]">
          KTL Bite’s is a local food brand from Mathura, serving hot, fresh, and
          tasty bites with a street-style twist. Simple food, bold flavours, and
          a whole lot of love.
        </p>
        <ul className="mt-8 lg:mt-11">
          {values.map(({ icon: Icon, text }) => (
            <li
              key={text}
              data-up
              className="subhead flex items-center gap-4.5 border-t border-line py-4 text-[1.375rem] lg:py-5"
            >
              <Icon aria-hidden className="size-7.5 text-orange" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </SectionReveal>
  );
}
