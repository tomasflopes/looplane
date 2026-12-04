const hex = (n: number) => n.toString(16).toUpperCase().padStart(2, "0");
const sum = (values: number[]) => values.reduce((total, v) => total + v, 0);

export function solve(value: unknown) {
  const { data, rowSums, colSums } = value as {
    data: number[][];
    rowSums: number[];
    colSums: number[];
  };
  const row = data.findIndex((values, r) => sum(values) % 256 !== rowSums[r]);
  const col = colSums.findIndex(
    (s, c) => sum(data.map((values) => values[c])) % 256 !== s,
  );
  const error = (sum(data[row]) - rowSums[row]) % 256;
  const original = (data[row][col] - error + 512) % 256;
  return `${row + 1} ${col + 1} ${hex(original)}`;
}
