"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { ButtonLink } from "@/components/ui/button";
import { BrushUnderline } from "@/components/ui/doodles";
import { SectionHeading } from "@/components/ui/section-heading";
import { gallery, instagram } from "@/data/site";

export function FoodGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = gallery[index];

  const step = (by: number) =>
    setIndex((i) => (i + by + gallery.length) % gallery.length);

  const view = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };

  return (
    <SectionReveal id="gallery" label="Food gallery" className="py-10 lg:py-12">
      <div className="panel-wrap">
        <div className="rounded-[2rem] bg-panel py-8 shadow-paper lg:flex lg:items-center lg:gap-8 lg:py-6 lg:pr-7 lg:pl-15">
          <div className="relative w-fit shrink-0 max-lg:px-7">
            <SectionHeading
              className="lg:text-[2.625rem]"
              lines={[
                "From Our",
                <span key="b" className="text-orange">
                  Food Gallery
                </span>,
              ]}
            />
            <BrushUnderline className="absolute right-0 -bottom-4 h-3.5 w-32 max-lg:right-7" />
          </div>
          <ul className="scroll-row flex gap-3 max-lg:mt-9 max-lg:px-8 lg:min-w-0 lg:flex-1 lg:gap-2.5 lg:overflow-visible lg:pl-3">
            {gallery.map(({ src, alt }, i) => (
              <li
                key={src}
                data-iris
                className="iris w-52 shrink-0 snap-start transition-[flex-grow] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-auto lg:min-w-0 lg:shrink lg:grow lg:basis-0 lg:focus-within:grow-[1.45] lg:hover:grow-[1.45]"
              >
                <button
                  type="button"
                  onClick={() => view(i)}
                  aria-label={`View photo: ${alt}`}
                  className="group relative block h-40 w-full -skew-x-6 overflow-hidden rounded-2xl bg-line lg:h-38"
                >
                  <span className="absolute inset-y-0 left-1/2 w-[max(118%,17rem)] -translate-x-1/2 skew-x-6">
                    <span data-zoom className="absolute inset-0">
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="300px"
                        className="object-cover object-[50%_58%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button
            data-up
            type="button"
            onClick={() => view(0)}
            aria-label="Open the photo viewer"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-nav transition-[background-color,color,scale] duration-350 ease-out hover:scale-110 hover:bg-orange hover:text-white max-lg:hidden"
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
        <div className="mt-8 flex flex-col gap-4 px-7 lg:flex-row lg:items-center lg:gap-8 lg:px-15">
          <h3 data-up className="display text-[1.75rem] leading-tight">
            A Little More of KTL Bite’s
          </h3>
          <p data-up className="max-w-[25rem] lg:border-l lg:border-line lg:pl-8">
            Fresh bites, food moments, and everything happening around KTL Bite’s.
          </p>
          <div data-up className="lg:ml-auto">
            <ButtonLink href={instagram.url} target="_blank" rel="noopener noreferrer">
              Follow @ktlbites
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </ButtonLink>
          </div>
        </div>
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
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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
