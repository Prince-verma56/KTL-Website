"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { gallery, instagram } from "@/data/site";

const tiles = [
  "col-span-2 h-57 sm:h-100 lg:col-span-6 lg:h-120",
  "h-54 sm:h-105 lg:col-span-3 lg:h-120",
  "h-54 sm:h-105 lg:col-span-3 lg:h-120",
  "col-span-2 h-57 sm:h-100 lg:col-span-7 lg:h-115",
];

export function FoodGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = gallery[index];

  const step = (by: number) =>
    setIndex((i) => (i + by + gallery.length) % gallery.length);

  return (
    <SectionReveal
      id="gallery"
      label="Food gallery"
      className="bg-white py-16 sm:py-20 lg:py-26"
    >
      <div className="wrap">
        <SectionHeading
          className="lg:[&>span]:inline-block"
          lines={[
            "From Our",
            <span key="b" className="text-orange">
              Food Gallery
            </span>,
          ]}
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10 lg:grid-cols-12">
          {gallery.map(({ src, alt }, i) => (
            <li key={src} data-wipe={i % 2 ? "up" : ""} className={tiles[i]}>
              <button
                type="button"
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                }}
                aria-label={`View photo: ${alt}`}
                className="group relative block size-full overflow-hidden rounded-2xl -outline-offset-3"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes={
                    i % 3 === 0
                      ? "(min-width: 1024px) 55vw, 92vw"
                      : "(min-width: 1024px) 25vw, 45vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="photo-shade absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-70 group-focus-visible:opacity-70" />
                <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white p-2.5 font-semibold transition-[opacity,translate] duration-300 ease-out sm:bottom-5 sm:left-5 sm:px-4 sm:py-2 pointer-fine:translate-y-2 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:translate-y-0 pointer-fine:group-focus-visible:opacity-100">
                  <span className="max-sm:hidden">View photo</span>
                  <ArrowUpRight aria-hidden className="size-4.5" />
                </span>
              </button>
            </li>
          ))}
          <li className="col-span-2 mt-8 self-center sm:mt-10 lg:col-span-5 lg:mt-0 lg:pl-14">
            <h3 data-up className="display text-[clamp(2.125rem,1.8rem+1.6vw,2.625rem)] leading-[1.02]">
              A Little More
              <br />
              of KTL Bite’s
            </h3>
            <p data-up className="mt-4 max-w-[28rem] text-muted sm:text-xl sm:leading-[1.55]">
              Fresh bites, food moments, and everything happening around KTL
              Bite’s.
            </p>
            <div data-up className="mt-6">
              <ButtonLink href={instagram.url} target="_blank" rel="noopener noreferrer">
                Follow @ktlbites
                <span className="sr-only"> on Instagram (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </li>
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-white"
      >
        <MotionConfig reducedMotion="user">
          <div className="grid h-full grid-rows-[auto_1fr_auto] gap-4 p-4 sm:p-6">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close photo viewer"
              className="grid size-12 place-items-center justify-self-end rounded-full bg-white text-charcoal transition-colors duration-250 hover:bg-orange hover:text-white"
            >
              <X aria-hidden />
            </button>
            <div className="relative min-h-0">
              <AnimatePresence initial={false}>
                <motion.div
                  key={photo.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="grid size-12 place-items-center rounded-full bg-charcoal-raised transition-colors duration-250 hover:bg-orange"
              >
                <ArrowLeft aria-hidden />
              </button>
              <p aria-live="polite" className="min-w-16 text-center font-semibold tabular-nums">
                {index + 1} of {gallery.length}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="grid size-12 place-items-center rounded-full bg-charcoal-raised transition-colors duration-250 hover:bg-orange"
              >
                <ArrowRight aria-hidden />
              </button>
            </div>
          </div>
        </MotionConfig>
      </dialog>
    </SectionReveal>
  );
}
