export function solve(value: unknown) {
  const words = (value as string)
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);
  words.sort();
  let once = 0;
  let distinct = 0;
  for (let i = 0; i < words.length;) {
    let j = i;
    while (j < words.length && words[j] === words[i]) j++;
    distinct++;
    if (j - i === 1) once++;
    i = j;
  }
  return String(once * distinct);
}
