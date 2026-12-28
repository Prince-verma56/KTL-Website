/** Sauce running down out of a panel until it fills the screen. */

type Drip = { at: number; width: number; reach: number; pace: number };

const WIDE: Drip[] = [
  { at: 0.05, width: 0.028, reach: 0.2, pace: 1.3 },
  { at: 0.14, width: 0.036, reach: 0.4, pace: 1 },
  { at: 0.24, width: 0.024, reach: 0.17, pace: 1.6 },
  { at: 0.35, width: 0.042, reach: 0.31, pace: 1.15 },
  { at: 0.47, width: 0.026, reach: 0.22, pace: 0.9 },
  { at: 0.57, width: 0.044, reach: 0.46, pace: 1.05 },
  { at: 0.68, width: 0.025, reach: 0.18, pace: 1.5 },
  { at: 0.78, width: 0.038, reach: 0.34, pace: 0.95 },
  { at: 0.88, width: 0.027, reach: 0.24, pace: 1.35 },
  { at: 0.96, width: 0.026, reach: 0.38, pace: 0.85 },
];
const NARROW: Drip[] = [
  { at: 0.09, width: 0.06, reach: 0.2, pace: 1.3 },
  { at: 0.29, width: 0.085, reach: 0.36, pace: 1 },
  { at: 0.5, width: 0.06, reach: 0.19, pace: 1.5 },
  { at: 0.7, width: 0.09, reach: 0.3, pace: 1.1 },
  { at: 0.92, width: 0.062, reach: 0.24, pace: 0.9 },
];

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

export type Sauce = {
  width: number;
  height: number;
  /** Space between the panel and the edge of the screen. */
  inset: number;
  /** How much of the sauce is tucked behind the panel. */
  tuck: number;
  /** Extra run for the glossy layer that leads the way. */
  lead?: number;
};

export function sauceShape(progress: number, { width, height, inset, tuck, lead = 0 }: Sauce) {
  const drips = width >= 1024 ? WIDE : NARROW;
  const front = tuck * smooth(progress * 7) + height * 1.06 * progress ** 1.65 + lead * smooth(progress * 4);
  const lengths = drips.map(
    ({ reach, pace }) => height * reach * 0.68 * smooth(progress * 1.5 * pace + 0.04 * pace) * (1 + lead / 400),
  );
  const depth = (u: number) => {
    let run = 0;
    let web = 0;
    drips.forEach(({ at, width: w }, i) => {
      const d = Math.abs(u - at) / w;
      // A straight-sided run with a round tip. Between two runs the sauce hangs
      // in a soft arch, like syrup over an edge.
      if (d < 1) run = Math.max(run, lengths[i] * (1 - d ** 3.2) ** 0.62);
      web += lengths[i] * 0.42 * Math.exp(-Math.max(0, d - 0.9) * 2.4);
    });
    return front + (run ** 3 + web ** 3) ** (1 / 3);
  };

  // It leaves the panel at the panel's width and spreads to the screen edges.
  const open = smooth(progress * 2.4);
  const side = inset * (1 - open);
  const neck = inset * (1 - smooth((progress - 0.9) * 10));
  const points: [number, number][] = [];
  const samples = Math.min(200, Math.max(110, Math.round(width / 8)));
  for (let i = 0; i <= samples; i++) points.push([side + (width - 2 * side) * (i / samples), depth(i / samples)]);
  const flare = (edge: number) => {
    const curve: [number, number][] = [];
    for (let i = 7; i >= 0; i--) curve.push([neck + (side - neck) * smooth(i / 8), (edge * 0.7 * i) / 8]);
    return curve;
  };
  const right = flare(depth(1)).map(([x, y]): [number, number] => [width - x, y]);
  const left = flare(depth(0)).reverse();
  const tips = drips.map(({ at, width: w }, i) => ({
    x: side + (width - 2 * side) * (at - w * 0.45),
    y: front + lengths[i] * 0.93,
    length: Math.min(lengths[i] * 0.35, 70),
  }));
  return { points: [...left, ...points, ...right], tips };
}
