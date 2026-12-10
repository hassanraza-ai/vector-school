export const tokens = [
  { label: "river", key: [2, 0], value: 6 },
  { label: "money", key: [0, 2], value: 2 },
  { label: "bank", key: [1, 1], value: 4 },
  { label: "loan", key: [0, 3], value: 8 },
] as const;

export const queries = {
  water: { label: "River context", vector: [2, 0] },
  finance: { label: "Money context", vector: [0, 2] },
} as const;

export type QueryId = keyof typeof queries;

export function attend(query: QueryId, maskLaterToken: boolean) {
  const [x, y] = queries[query].vector;
  const inputs = tokens.map((token, index) => ({
    ...token,
    masked: maskLaterToken && index === 3,
    score: (token.key[0] * x + token.key[1] * y) / Math.sqrt(2),
  }));
  const max = Math.max(...inputs.filter(input => !input.masked).map(input => input.score));
  const signals = inputs.map(input => input.masked ? 0 : Math.exp(input.score - max));
  const total = signals.reduce((sum, value) => sum + value, 0);
  return inputs.map((input, index) => {
    const weight = signals[index] / total;
    return { ...input, weight, contribution: weight * input.value };
  });
}

export function combineValues(weights: ReturnType<typeof attend>) {
  return weights.reduce((sum, input) => sum + input.contribution, 0);
}
