export function solve(value: unknown) {
  const { kernel, image } = value as { kernel: number[][]; image: number[][] };
  let best = -Infinity;
  for (let r = 0; r + 2 < image.length; r++)
    for (let c = 0; c + 2 < image[0].length; c++) {
      let sum = 0;
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) sum += kernel[i][j] * image[r + i][c + j];
      best = Math.max(best, sum);
    }
  return String(best);
}
