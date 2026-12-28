import Image from "next/image";

/** Hand-drawn accents and paper pieces shared by the sections. */

export function Sparks({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 70" aria-hidden className={`fill-none stroke-orange ${className}`} strokeWidth="5" strokeLinecap="round">
      <path data-draw pathLength={1} d="M52 25 36 5" />
      <path data-draw pathLength={1} d="M40 38 10 22" />
      <path data-draw pathLength={1} d="M36 54 5 57" />
    </svg>
  );
}

export function CurvedArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 50" aria-hidden className={`fill-none stroke-charcoal ${className}`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path data-draw pathLength={1} d="M4 8C22 48 78 54 112 10" />
      <path data-draw pathLength={1} d="M95 13 113 8 114 27" />
    </svg>
  );
}

export function BrushUnderline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden className={`fill-none stroke-orange ${className}`} strokeLinecap="round">
      <path data-draw pathLength={1} strokeWidth="6" d="M5 17C60 5 140 2 214 7" />
      <path data-draw pathLength={1} strokeWidth="3" d="M52 20C98 12 142 11 186 13" />
    </svg>
  );
}

export function Dash() {
  return <span aria-hidden className="inline-block h-1 w-9 rounded-full bg-orange align-middle" />;
}

export function LeafSprig({ className = "", drift }: { className?: string; drift?: number }) {
  return (
    <span aria-hidden data-leaf className={`pointer-events-none absolute z-20 block ${className}`}>
      <span data-drift={drift} className="block">
        <Image src="/images/leaf.webp" alt="" width={640} height={643} sizes="220px" className="h-auto w-full" />
      </span>
    </span>
  );
}

/** A small seeded generator, so server and browser draw the same tear. */
function tear(seed: number) {
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const points: string[] = [];
  const add = (x: number, y: number) => points.push(`${Math.round(x)} ${Math.round(y)}`);
  for (let i = 0; i <= 40; i++) add(6 + i * 24.2, 8 + next() * 7 + Math.sin(i / 6) * 5);
  for (let i = 1; i <= 22; i++) add(976 - next() * 13 + Math.sin(i / 2.6) * 9, 8 + i * 22);
  for (let i = 1; i <= 60; i++) add(974 - i * 16.1, 486 - next() * 11 + Math.sin(i / 5) * 7);
  for (let i = 1; i <= 16; i++) add(8 + next() * 6, 484 - i * 29);
  return `M${points.join("L")}Z`;
}

const TEARS = [tear(41), tear(97)];

export function TornPaper({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute block ${className}`}>
      <svg data-paper viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 size-full translate-x-[1.6%] rotate-[1.4deg]">
        <path d={TEARS[1]} className="fill-line" />
      </svg>
      <svg data-paper viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 size-full drop-shadow-[0_10px_18px_rgb(23_21_19/0.1)]">
        <path d={TEARS[0]} className="fill-white" />
      </svg>
    </span>
  );
}
