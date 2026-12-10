export type Point = { x: number; y: number };

export const surfaces = {
  bowl: {
    label: "Convex bowl",
    loss: ({ x, y }: Point) => x ** 2 + 0.5 * y ** 2,
    gradient: ({ x, y }: Point) => ({ x: 2 * x, y }),
  },
  saddle: {
    label: "Saddle",
    loss: ({ x, y }: Point) => x ** 2 + (1 - y ** 2 / 2) ** 2,
    gradient: ({ x, y }: Point) => ({ x: 2 * x, y: y ** 3 - 2 * y }),
  },
  ravine: {
    label: "Narrow ravine",
    loss: ({ x, y }: Point) => 2 * (x - y) ** 2 + 0.08 * (x + y) ** 2,
    gradient: ({ x, y }: Point) => ({
      x: 4 * (x - y) + 0.16 * (x + y),
      y: -4 * (x - y) + 0.16 * (x + y),
    }),
  },
};

export type SurfaceId = keyof typeof surfaces;

export type OptimizerStep = Point & {
  step: number;
  loss: number;
  velocity: Point;
};

export const startingPositions = {
  example: { label: "Worked example (2, 0)", x: 2, y: 0 },
  diagonal: { label: "Away from the axis (1.6, −0.7)", x: 1.6, y: -0.7 },
  center: { label: "Stationary point (0, 0)", x: 0, y: 0 },
  nudge: { label: "Nudge the stationary point (0, 0.1)", x: 0, y: 0.1 },
};

export type StartId = keyof typeof startingPositions;

export const rates = [0.02, 0.05, 0.1, 0.25, 0.5, 0.75, 1, 1.25];
export const plotLimit = 2.5;
export const maxSteps = 60;

export function startRun(surface: SurfaceId, start: StartId): OptimizerStep {
  const { x, y } = startingPositions[start];
  return { x, y, loss: surfaces[surface].loss({ x, y }), step: 0, velocity: { x: 0, y: 0 } };
}

export function nextStep(
  surface: SurfaceId,
  current: OptimizerStep,
  rate: number,
  momentum: number,
): OptimizerStep {
  const gradient = surfaces[surface].gradient(current);
  const velocity = {
    x: momentum * current.velocity.x - rate * gradient.x,
    y: momentum * current.velocity.y - rate * gradient.y,
  };
  const position = { x: current.x + velocity.x, y: current.y + velocity.y };
  return { ...position, velocity, loss: surfaces[surface].loss(position), step: current.step + 1 };
}

export function atRunLimit(step: OptimizerStep) {
  return step.step >= maxSteps || !Number.isFinite(step.loss) || step.loss > 1e8;
}

export function formatValue(value: number) {
  if (value === 0) return "0";
  const absolute = Math.abs(value);
  if (absolute >= 10000 || absolute < 0.001) return value.toExponential(2);
  return String(Number(value.toFixed(3)));
}
