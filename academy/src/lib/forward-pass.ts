export type Activation = "relu" | "linear";

export function forwardPass(x1: number, x2: number, activation: Activation, useSecond: boolean) {
  const z1 = x1 + x2;
  const z2 = x1 - x2;
  const h1 = activation === "relu" ? Math.max(0, z1) : z1;
  const h2 = activation === "relu" ? Math.max(0, z2) : z2;
  return { x1, x2, z1, z2, h1, h2, useSecond, score: h1 - (useSecond ? 2 * h2 : 0) };
}

export type NetworkReading = ReturnType<typeof forwardPass>;
