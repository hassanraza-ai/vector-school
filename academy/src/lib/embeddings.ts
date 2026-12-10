type Vector = readonly [number, number, number, number];

export const examples = [
  { id: "bus-delay", label: "Bus delay", vector: [3, 1, 0, 3] },
  { id: "train-delay", label: "Train delay", vector: [2.75, 1.25, 0, 2.75] },
  { id: "bus-timetable", label: "Bus timetable", vector: [3, 1, 0, 0] },
  { id: "park-trail", label: "Park trail", vector: [0, 3, 0, 0] },
  { id: "park-map", label: "Park map", vector: [0.5, 3.4, 0.2, 0] },
  { id: "rain-plan", label: "Rain plan", vector: [0.8, 2.1, 2.6, 2.5] },
] as const;

export type EmbeddingExample = typeof examples[number];
export type EmbeddingId = EmbeddingExample["id"];

export function distance(from: Vector, to: Vector, dimensions = 4) {
  return Math.hypot(...from.slice(0, dimensions).map((value, index) => value - to[index]));
}

export function compareExamples(query: EmbeddingExample) {
  return examples.filter(example => example.id !== query.id)
    .map(example => ({
      ...example,
      fullDistance: distance(query.vector, example.vector),
      projectedDistance: distance(query.vector, example.vector, 2),
    }))
    .sort((a, b) => a.fullDistance - b.fullDistance || a.label.localeCompare(b.label));
}
