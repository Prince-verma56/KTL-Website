"use client";

import { MapPin } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Wordmark } from "@/components/ui/wordmark";
import { navLinks } from "@/data/site";

function useActiveSection() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    // A section is current while it crosses a line 40% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-cream shadow-nav" : ""
        }`}
      >
        <div
          className={`wrap flex items-center gap-10 transition-[padding] duration-300 ease-out ${
            scrolled ? "py-2.5" : "py-5 lg:py-7"
          }`}
        >
          <a href="#home" aria-label="KTL Bite’s, back to top">
            <Wordmark
              className={`transition-[font-size] duration-300 ease-out ${
                scrolled ? "text-[1.75rem]" : "text-[2.125rem]"
              }`}
            />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 xl:gap-9">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="group relative block py-2 font-semibold"
                  >
                    {label}
                    {active === id ? (
                      <motion.span
                        layoutId="nav-indicator"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 bottom-0.5 h-[3px] bg-orange"
                      />
                    ) : (
                      <span className="absolute inset-x-0 bottom-0.5 h-[3px] origin-left scale-x-0 bg-orange transition-transform duration-250 ease-out group-hover:scale-x-50" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#location"
            className="group ml-auto hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold lg:flex"
          >
            <MapPin
              aria-hidden
              className="size-5 text-orange transition-transform duration-250 ease-out group-hover:-translate-y-0.5"
            />
            <span className="link-underline">Mathura</span>
          </a>

          <MobileMenu active={active} />
        </div>
      </header>
    </MotionConfig>
  );
}
