import { Fragment, type ReactNode } from "react";

/** Each line sits in its own mask so it can slide up on reveal. */
export function SectionHeading({
  lines,
  className = "",
}: {
  lines: ReactNode[];
  className?: string;
}) {
  return (
    <h2 className={`display text-section ${className}`}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="line-mask">
            <span data-line className="block">
              {line}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </h2>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      data-up
      className={`text-[0.8125rem] font-bold tracking-[0.14em] uppercase sm:text-sm ${className}`}
    >
      {children}
    </p>
  );
}
