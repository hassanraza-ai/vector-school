export const image = [
  [1, 1, 0, 0],
  [1, 1, 0, 0],
  [1, 1, 0, 0],
  [0, 0, 1, 1],
] as const;

export const kernels = {
  columns: { label: "Left–right contrast", weights: [[1, -1], [1, -1]] },
  rows: { label: "Top–bottom contrast", weights: [[1, 1], [-1, -1]] },
  sum: { label: "Local brightness", weights: [[1, 1], [1, 1]] },
} as const;

export type KernelId = keyof typeof kernels;

export function filteredPatch(kernel: KernelId, stride: number, padding: number, row: number, column: number) {
  const firstRow = row * stride - padding;
  const firstColumn = column * stride - padding;
  const terms = kernels[kernel].weights.flatMap((line, offsetRow) => line.map((weight, offsetColumn) => {
    const sourceRow = firstRow + offsetRow;
    const sourceColumn = firstColumn + offsetColumn;
    const pixel = image[sourceRow]?.[sourceColumn] ?? 0;
    return { row: sourceRow, column: sourceColumn, pixel, weight, contribution: pixel === 0 ? 0 : pixel * weight };
  }));
  return { terms, response: terms.reduce((sum, term) => sum + term.contribution, 0) };
}

export function filterImage(kernel: KernelId, stride: number, padding: number) {
  const size = Math.floor((image.length + 2 * padding - 2) / stride) + 1;
  return Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, column) => filteredPatch(kernel, stride, padding, row, column).response),
  );
}
