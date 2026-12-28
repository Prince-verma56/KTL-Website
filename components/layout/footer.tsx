import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { SectionReveal } from "@/components/animations/section-reveal";
import { SocialIcon } from "@/components/ui/social-icon";
import { Wordmark } from "@/components/ui/wordmark";
import { showcase } from "@/data/menu";
import { location, navLinks, socialLinks } from "@/data/site";

const heading = "text-lg font-bold";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title} data-up>
      <h2 className={heading}>{title}</h2>
      <ul className="mt-1.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="inline-block py-2.5 leading-tight lg:py-1.5">
              <span className="link-underline">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden className={`pointer-events-none absolute bottom-0 ${className}`}>
      <path d="M0 20C70 12 90 70 170 84S300 120 400 160H0Z" className="fill-orange-soft/55" />
      <path d="M0 74C80 70 110 112 190 122S290 146 340 160H0Z" className="fill-orange-soft" />
    </svg>
  );
}

export function Footer() {
  return (
    <SectionReveal
      as="footer"
      id="contact"
      start={88}
      className="relative overflow-clip pt-10 lg:pt-12"
    >
      <Wave className="left-0 h-24 w-[38vw] max-w-100 lg:h-32" />
      <Wave className="right-0 h-20 w-[34vw] max-w-90 -scale-x-100 lg:h-28" />

      <div className="wrap relative">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 xl:grid-cols-[1.75fr_0.8fr_0.8fr_1.1fr_1.25fr]">
          <div data-up className="col-span-full flex items-center gap-6 border-line max-xl:border-b max-xl:pb-8 xl:col-span-1 xl:self-start xl:border-r xl:py-6 xl:pr-6">
            <Wordmark className="shrink-0 text-[3.25rem]" />
            <p className="max-w-[18rem] lg:max-xl:max-w-[26rem] text-[0.9375rem] leading-normal">
              A local food brand from Mathura, serving fresh, tasty and
              street-style favorites for every food lover.
            </p>
          </div>

          <LinkColumn
            title="Quick Links"
            links={navLinks.map(({ id, label }) => ({ label, href: `#${id}` }))}
          />
          <LinkColumn
            title="Our Menu"
            links={showcase.map(({ name, opens }) => ({
              label: name,
              href: `#menu-${opens}`,
            }))}
          />

          <div data-up className="max-sm:col-span-full">
            <h2 className={heading}>Visit Us</h2>
            <address className="mt-3 flex gap-2.5 leading-snug not-italic">
              <MapPin aria-hidden className="size-7 shrink-0 fill-orange text-white" />
              <span>
                {location.lines[0]}
                <br />
                {location.lines[1]}
              </span>
            </address>
            <a
              href={location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 inline-flex items-center gap-2 py-2 font-bold text-[#c23e00]"
            >
              <span className="link-underline">Get Directions</span>
              <ArrowRight
                aria-hidden
                className="size-5 transition-transform duration-350 ease-out group-hover:translate-x-1"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div data-ink className="ink self-end max-lg:hidden">
            <Image src="/images/mathura-location.webp" alt="" width={1536} height={864} sizes="280px" className="h-auto w-full opacity-75 mix-blend-multiply" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-5 text-[0.9375rem] font-medium">
          <p>© 2026 KTL Bite’s. All rights reserved.</p>
          <p>Made with love in Mathura</p>
          <div className="flex items-center gap-1">
            <p className="mr-2">Follow Us</p>
            {socialLinks.map(({ platform, label, url }) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="grid size-11 place-items-center rounded-full transition-[background-color,color,rotate] duration-350 ease-out hover:-rotate-8 hover:bg-charcoal hover:text-white"
              >
                <SocialIcon platform={platform} className="size-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
