import { characters } from "@/lib/challenges/primitives";
import type { DeterministicRng } from "@/lib/rng";

const STOPS = ["TAA", "TAG", "TGA"];

export function generate(rng: DeterministicRng) {
  for (;;) {
    const prefix = characters(rng, rng.nextInt(60, 200), "ACGT");
    const codons: string[] = [];
    for (let i = rng.nextInt(500, 800); i > 0;) {
      const codon = characters(rng, 3, "ACGT");
      if (STOPS.includes(codon)) continue;
      codons.push(codon);
      i--;
    }
    const dna = `${prefix}ATG${codons.join("")}${rng.pick(STOPS)}${characters(rng, rng.nextInt(30, 120), "ACGT")}`;
    if (dna.indexOf("ATG") === prefix.length)
      return { value: dna, display: dna };
  }
}
