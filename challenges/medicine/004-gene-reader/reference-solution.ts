const BASES = "ACGT";
const STOPS = ["TAA", "TAG", "TGA"];
const index = (codon: string) =>
  [...codon].reduce((n, base) => n * 4 + BASES.indexOf(base), 0);

export function solve(value: unknown) {
  const dna = value as string;
  const counts = new Array<number>(64).fill(0);
  let length = 0;
  for (let i = dna.indexOf("ATG"); i + 3 <= dna.length; i += 3) {
    const codon = dna.slice(i, i + 3);
    counts[index(codon)]++;
    length++;
    if (STOPS.includes(codon)) break;
  }
  return String(length * Math.max(...counts));
}
