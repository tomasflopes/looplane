export function solve(value: unknown) {
  const { gpus, files } = value as { gpus: number; files: number[] };
  const fits = (limit: number) => {
    let used = 1;
    let load = 0;
    for (const size of files) {
      if (load + size > limit) {
        used++;
        load = 0;
      }
      load += size;
    }
    return used <= gpus;
  };
  let low = Math.max(...files);
  let high = files.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(mid)) high = mid;
    else low = mid + 1;
  }
  return String(low);
}
