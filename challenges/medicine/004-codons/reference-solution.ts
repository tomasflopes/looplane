export function solve(value: unknown) {
  const dna = value as string;
  const counts = new Map<string, number>();
  for (let i = 0; i + 3 <= dna.length; i += 3) {
    const codon = dna.slice(i, i + 3);
    counts.set(codon, (counts.get(codon) ?? 0) + 1);
  }
  let best = "";
  let bestCount = 0;
  for (const [codon, count] of counts)
    if (count > bestCount || (count === bestCount && codon < best)) {
      best = codon;
      bestCount = count;
    }
  return best;
}
