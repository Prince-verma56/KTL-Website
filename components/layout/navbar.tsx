"use client";

import { ChevronDown, MapPin } from "lucide-react";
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
  const section = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  // The footer is too short to reach the middle of a tall screen.
  const active = atEnd ? "contact" : section;

  useEffect(() => {
    const onScroll = () => {
      const { scrollHeight } = document.documentElement;
      setScrolled(window.scrollY > 32);
      setAtEnd(window.scrollY + window.innerHeight > scrollHeight - 80);
    };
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
          className={`wrap flex items-center transition-[padding] duration-500 ease-out ${
            scrolled ? "py-2.5" : "py-5"
          }`}
        >
          <a href="#home" aria-label="KTL Bite’s, back to top" className="lg:flex-1">
            <Wordmark
              className={`transition-[font-size] duration-300 ease-out ${
                scrolled ? "text-[1.75rem]" : "text-[2.125rem]"
              }`}
            />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1 xl:gap-3">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={`group relative block rounded-full px-5 py-2 font-semibold transition-colors duration-350 xl:px-6.5 ${
                      active === id ? "text-white" : "hover:text-orange-deep"
                    }`}
                  >
                    {active === id ? (
                      <motion.span
                        layoutId="nav-indicator"
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-orange-deep"
                      />
                    ) : (
                      <span className="absolute inset-x-6 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-orange transition-transform duration-350 ease-out group-hover:scale-x-100" />
                    )}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden flex-1 justify-end lg:flex">
          <a
            href="#location"
            className="group flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold shadow-nav"
          >
            <MapPin
              aria-hidden
              className="size-5.5 fill-orange text-white transition-transform duration-350 ease-out group-hover:-translate-y-0.5"
            />
            <span className="link-underline">Mathura</span>
            <ChevronDown aria-hidden className="size-4 transition-transform duration-350 ease-out group-hover:translate-y-0.5" />
          </a>
          </div>

          <MobileMenu active={active} />
        </div>
      </header>
    </MotionConfig>
  );
}
