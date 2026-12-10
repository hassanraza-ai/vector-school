export type Inspection = { width: number; passes: boolean };

export const trainingParts: Inspection[] = [
  { width: 44, passes: false },
  { width: 46, passes: false },
  { width: 47, passes: false },
  { width: 49, passes: true },
  { width: 51, passes: true },
  { width: 53, passes: true },
];

export const testParts: Inspection[] = [
  { width: 45, passes: false },
  { width: 46, passes: true },
  { width: 50, passes: false },
  { width: 52, passes: true },
  { width: 55, passes: true },
  { width: 57, passes: false },
];

export function predictPass(width: number, threshold: number) {
  return width >= threshold;
}

export function countCorrect(parts: Inspection[], threshold: number) {
  return parts.filter(part => predictPass(part.width, threshold) === part.passes).length;
}

export function fitThreshold(parts: Inspection[]) {
  if (parts.length === 0) throw new Error("The classifier needs at least one training example.");
  const widths = [...new Set(parts.map(part => part.width))].sort((a, b) => a - b);
  const thresholds = [widths[0], ...widths.slice(1).map((right, index) => (widths[index] + right) / 2), Infinity];
  let best = thresholds[0];
  let bestScore = -1;

  for (const threshold of thresholds) {
    const score = countCorrect(parts, threshold);
    if (score > bestScore) {
      best = threshold;
      bestScore = score;
    }
  }

  return best;
}
