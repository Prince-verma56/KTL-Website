const tones = {
  light: ["text-orange", "text-charcoal"],
  dark: ["text-orange", "text-white"],
  orange: ["text-charcoal", "text-white"],
  branded: ["text-[#2a1709]", "text-[#2a1709]"],
} as const;

/** Type-set wordmark. Swap for the original logo artwork once supplied. */
export function Wordmark({
  tone = "light",
  className = "",
}: {
  tone?: keyof typeof tones;
  className?: string;
}) {
  const [top, bottom] = tones[tone];
  return (
    <span
      className={`inline-flex flex-col font-display leading-[0.8] font-black tracking-[-0.03em] italic ${className}`}
    >
      <span className={top}>KTL</span>
      <span className={bottom}>Bite’s</span>
    </span>
  );
}
