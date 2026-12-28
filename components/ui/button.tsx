import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-orange text-white hover:bg-orange-deep",
  secondary:
    "text-charcoal ring-2 ring-charcoal ring-inset hover:bg-charcoal hover:text-white",
  dark: "bg-charcoal text-white hover:bg-charcoal-raised",
};

const base =
  "group/btn inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-[1.1875rem] leading-tight font-bold whitespace-nowrap transition-[background-color,color,transform] duration-250 ease-out active:scale-[0.97]";

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-5.5 transition-transform duration-250 ease-out group-hover/btn:translate-x-1.5"
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return (
    <a className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
      <Arrow />
    </a>
  );
}

export function Button({
  variant = "dark",
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { variant?: keyof typeof styles }) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
      <Arrow />
    </button>
  );
}
