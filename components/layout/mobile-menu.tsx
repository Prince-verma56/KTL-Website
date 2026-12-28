"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import { location, navLinks, socialLinks } from "@/data/site";

/** Full-screen menu in a native dialog, which handles focus and Escape. */
export function MobileMenu({ active }: { active: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div className="ml-auto lg:hidden">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => dialog.current?.showModal()}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="grid size-12 place-items-center rounded-full bg-white"
      >
        <Menu aria-hidden />
      </motion.button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-orange text-white"
      >
        <div className="flex min-h-full flex-col px-6 pt-5 pb-10 sm:px-10">
          <div className="flex items-center justify-between">
            <Wordmark tone="orange" className="text-[2.125rem]" />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close menu"
              className="grid size-12 place-items-center rounded-full bg-white text-charcoal"
            >
              <X aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto py-8">
            <ul>
              {navLinks.map(({ id, label }, i) => (
                <li
                  key={id}
                  className="menu-dialog-item"
                  style={{ transitionDelay: `${120 + i * 45}ms` }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => dialog.current?.close()}
                    aria-current={active === id ? "location" : undefined}
                    className="display inline-block py-2.5 text-5xl leading-tight aria-[current]:text-charcoal"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-[1.1875rem] font-bold">{location.short}</p>
          <ul className="mt-2 flex gap-6">
            {socialLinks.map(({ platform, label, url }) => (
              <li key={platform}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-2 text-[1.1875rem] font-bold underline decoration-2 underline-offset-4"
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  );
}
