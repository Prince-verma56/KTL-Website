import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Shared motion values. Long, soft landings keep everything feeling fluid. */
export const EASE_OUT = "power4.out";
export const EASE_IN_OUT = "power3.inOut";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Seconds a scroll-linked movement trails the page, on top of the Lenis glide. */
export const SCRUB = 0.9;

export { gsap, ScrollTrigger, useGSAP };
