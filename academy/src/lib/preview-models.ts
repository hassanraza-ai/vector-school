export const images = [
  [[2, 5, 1, 4], [8, 3, 7, 2], [4, 6, 0, 3]],
  [[4, 9, 0, 8], [6, 1, 5, 2], [3, 7, 4, 1]],
];

export const samples = [
  { id: "A", x: -1, y: 1, label: "Differ" },
  { id: "B", x: 1, y: 1, label: "Agree" },
  { id: "C", x: -1, y: -1, label: "Agree" },
  { id: "D", x: 1, y: -1, label: "Differ" },
];

export type Point = [number, number, number];
const cloud: Point[] = [[2, 0, 0], [-2, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 0.5], [0, 0, -0.5]];
export function project(angle: number) {
  const radians = angle * Math.PI / 180;
  const axis: Point = [Math.cos(radians), Math.sin(radians), 0];
  const points = cloud.map(point => {
    const score = point[0] * axis[0] + point[1] * axis[1];
    const projected: Point = [score * axis[0], score * axis[1], 0];
    const squaredError = point.reduce((sum, value, i) => sum + (value - projected[i]) ** 2, 0);
    return { point, projected, score, squaredError };
  });
  const retained = points.reduce((sum, p) => sum + p.score ** 2, 0)
    / cloud.reduce((sum, p) => sum + p.reduce((s, v) => s + v ** 2, 0), 0);
  return { axis, points, retained };
}

// Three equally likely training sets, evaluated at a single fixed input.
export function decompose(flexibility: number) {
  const truth = 5;
  const predictions = [[2, 2, 2], [4, 5, 6], [1, 5, 9]][flexibility];
  const mean = predictions.reduce((a, b) => a + b) / predictions.length;
  const variance = predictions.reduce((sum, v) => sum + (v - mean) ** 2, 0) / predictions.length;
  const biasSquared = (mean - truth) ** 2;
  return { predictions, truth, mean, variance, biasSquared, mse: biasSquared + variance };
}

export function updateBelief(priorPercent: number) {
  const faulty = priorPercent * 10;
  const working = 1000 - faulty;
  const hits = faulty * 0.9;
  const falseAlarms = working * 0.1;
  return { faulty, working, hits, falseAlarms, posterior: hits / (hits + falseAlarms) };
}

export function assign(scale: number) {
  const centers: Point[] = [[0, 0, 0], [3, 2, 2]];
  const query: Point = [1, 0, 2];
  const scaled = ([x, y, z]: Point): Point => [x, y, z * scale];
  const distances = centers.map(([x, y, z]) => Math.hypot(x - query[0], y - query[1], (z - query[2]) * scale));
  const nearest = distances[0] < distances[1] ? "A" : distances[1] < distances[0] ? "B" : "Tie";
  return { query: scaled(query), centers: centers.map(scaled), distances, nearest };
}
