export function solve(value: unknown) {
  const { kernel, image } = value as { kernel: number[][]; image: number[][] };
  const rows = image.length - 2;
  const cols = image[0].length - 2;
  const feature = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      let sum = 0;
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) sum += kernel[i][j] * image[r + i][c + j];
      return Math.max(0, sum);
    }),
  );
  let total = 0;
  let zeros = 0;
  for (let r = 0; r + 1 < rows; r += 2)
    for (let c = 0; c + 1 < cols; c += 2) {
      const m = Math.max(
        feature[r][c],
        feature[r][c + 1],
        feature[r + 1][c],
        feature[r + 1][c + 1],
      );
      total += m;
      if (m === 0) zeros++;
    }
  return `${total} ${zeros}`;
}
