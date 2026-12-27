export function solve(value: unknown) {
  const grid = value as number[][];
  let notes = 0;
  let longest = 0;
  for (const row of grid) {
    let length = 0;
    for (let c = 0; c <= row.length; c++) {
      const cell = c < row.length ? row[c] : 0;
      if (cell === 0 || cell === 2) {
        longest = Math.max(longest, length);
        length = 0;
      }
      if (cell === 0) continue;
      if (length === 0) notes++;
      length++;
    }
  }
  let chords = 0;
  for (let c = 0; c < grid[0].length; c++) {
    let sounding = 0;
    for (const row of grid) if (row[c] !== 0) sounding++;
    if (sounding >= 3) chords++;
  }
  return String(notes * longest * chords);
}
