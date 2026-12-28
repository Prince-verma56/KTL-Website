import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { SocialIcon } from "@/components/ui/social-icon";
import { Wordmark } from "@/components/ui/wordmark";
import { showcase } from "@/data/menu";
import { location, navLinks, socialLinks } from "@/data/site";

const heading = "subhead text-[1.375rem] text-orange";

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
      <ul className="mt-2.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="inline-block py-2">
              <span className="link-underline">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <SectionReveal
      as="footer"
      id="contact"
      start="top 85%"
      className="bg-charcoal pt-14 pb-8 text-white lg:pt-24 lg:pb-10"
    >
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1.35fr]">
          <div data-up className="col-span-full lg:col-span-1">
            <Wordmark tone="dark" className="text-[3.5rem] lg:text-[4.25rem]" />
            <p className="mt-6 max-w-[26rem] text-on-dark-muted lg:max-w-[20.5rem]">
              A local food brand from Mathura, serving fresh, tasty and
              street-style favorites for every food lover.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map(({ platform, label, url }) => (
                <li key={platform}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-12 items-center gap-3 rounded-full border-[1.5px] border-line-dark px-4.5 font-semibold transition-colors duration-250 hover:border-orange hover:bg-orange"
                  >
                    <SocialIcon
                      platform={platform}
                      className="size-5.5 transition-transform duration-250 ease-out group-hover:-rotate-8"
                    />
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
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
            <address className="mt-4 flex gap-3 not-italic">
              <MapPin aria-hidden className="mt-0.5 size-6 shrink-0 text-orange" />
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
              className="group mt-3 inline-flex items-center gap-2 py-2 text-[1.1875rem] font-bold"
            >
              <span className="link-underline">Get Directions</span>
              <ArrowUpRight
                aria-hidden
                className="size-5 text-orange transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div aria-hidden className="mt-12 flex items-center gap-1.5 lg:mt-20">
          <span className="h-1.5 w-25 -skew-x-24 bg-orange lg:w-55" />
          <span className="h-0.5 grow bg-line-dark" />
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-1.5 text-[0.9375rem] font-medium text-on-dark-muted">
          <p>© 2026 KTL Bite’s. All rights reserved.</p>
          <p>Made with love in Mathura</p>
        </div>
      </div>
    </SectionReveal>
  );
}
