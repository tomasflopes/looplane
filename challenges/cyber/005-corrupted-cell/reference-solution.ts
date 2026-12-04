const checksum = (values: number[]) =>
  values.reduce((total, v) => total + v, 0) % 256;

export function solve(value: unknown) {
  const { data, rowSums, colSums } = value as {
    data: number[][];
    rowSums: number[];
    colSums: number[];
  };
  const row = data.findIndex((values, r) => checksum(values) !== rowSums[r]);
  const col = colSums.findIndex(
    (sum, c) => checksum(data.map((values) => values[c])) !== sum,
  );
  return `${row + 1} ${col + 1}`;
}
