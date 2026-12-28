/** The falling ribbon of chutney in the preloader, drawn on a canvas. */

export type Pour = {
  /** 0 to 1: how far the front of the pour has fallen towards the momo. */
  head: number;
  /** 0 to 1: the same for its end, once the pour stops. */
  tail: number;
};

const FLECKS = [0.05, 0.17, 0.26, 0.38, 0.49, 0.6, 0.71, 0.83, 0.94];

export function drawPour(
  context: CanvasRenderingContext2D,
  { head, tail }: Pour,
  { width, contact, thickness, time }: { width: number; contact: number; thickness: number; time: number },
) {
  context.clearRect(0, 0, width, contact + thickness * 2);
  const top = tail * contact;
  const bottom = head * contact;
  if (bottom - top < 2) return;

  // Falling sauce speeds up, so it thins out, ripples and starts to sway.
  const center = (y: number) => {
    const p = y / contact;
    return width / 2 + p * p * thickness * 0.4 * Math.sin(time * 8 - p * 5);
  };
  const half = (y: number) => {
    const p = y / contact;
    let w = thickness * (0.62 - 0.32 * Math.sqrt(p));
    w *= 1 + 0.13 * Math.sin(y * 0.017 - time * 15) + 0.07 * Math.sin(y * 0.043 - time * 24);
    if (head < 1) {
      // A heavy round drop leads the way.
      const d = bottom - y;
      const radius = thickness * 0.62;
      const round = d < radius ? Math.sqrt(1 - (1 - d / radius) ** 2) : 1;
      const neck = Math.min(1, Math.max(0, (d - radius) / (thickness * 2.2)));
      w = round * (radius + (w - radius) * neck * neck * (3 - 2 * neck));
    } else {
      // It piles up and spreads where it lands.
      w *= 1 + 1.5 * Math.max(0, 1 - (contact - y) / (thickness * 1.1)) ** 2;
    }
    if (tail > 0) w *= Math.sqrt(Math.min(1, (y - top) / (thickness * 4)));
    return Math.max(0, w);
  };

  const rows: number[] = [];
  for (let y = top; y < bottom; y += 3) rows.push(y);
  rows.push(bottom);
  const ribbon = (offset: number, scale: number) => {
    context.beginPath();
    for (const y of rows) context.lineTo(center(y) + half(y) * (offset - scale), y);
    for (const y of rows.toReversed()) context.lineTo(center(y) + half(y) * (offset + scale), y);
    context.closePath();
    context.fill();
  };

  const body = context.createLinearGradient(width / 2 - thickness * 0.6, 0, width / 2 + thickness * 0.6, 0);
  body.addColorStop(0, "#7a0f05");
  body.addColorStop(0.38, "#cf2f17");
  body.addColorStop(0.62, "#b8230f");
  body.addColorStop(1, "#6d0c04");
  context.fillStyle = body;
  ribbon(0, 1);
  context.fillStyle = "rgb(255 120 84 / 0.5)";
  ribbon(-0.42, 0.13);
  context.fillStyle = "rgb(255 226 210 / 0.65)";
  ribbon(-0.45, 0.045);

  // Chilli flakes carried along by the flow.
  context.fillStyle = "#f2a53b";
  FLECKS.forEach((start, i) => {
    const y = ((start + time * 1.5) % 1) ** 1.4 * contact;
    if (y < top + thickness || y > bottom - thickness) return;
    context.beginPath();
    context.ellipse(center(y) + half(y) * (((i * 37) % 11) / 11 - 0.4), y, 2.2, 3.4, i, 0, Math.PI * 2);
    context.fill();
  });
}

/** Chutney creeping over the momo: the middle runs first, each drip at its own pace. */
export function coatShape(progress: number) {
  const points = Array.from({ length: 33 }, (_, i) => {
    const x = i / 32;
    const wait = 0.42 * Math.abs(x - 0.5) * 2 + 0.13 * Math.sin(x * 17) + 0.09 * Math.sin(x * 33 + 1);
    const run = Math.min(1, Math.max(0, progress * 1.85 - wait - 0.2));
    return `${(x * 100).toFixed(1)}% ${(102 * run * (2 - run)).toFixed(1)}%`;
  });
  return `polygon(0% 0%,100% 0%,${points.reverse().join(",")})`;
}
