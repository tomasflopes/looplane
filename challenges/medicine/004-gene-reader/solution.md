# Cut the strand into threes and count the codons

## The idea

Three steps:

1. **Find the start.** `dna.indexOf("ATG")` gives the position of the first `ATG`. It can be at any position, not just at a multiple of 3.
2. **Cut codons.** From that position, take 3 letters at a time with `substring(i, i + 3)` and move `i` forward by 3. Count each codon. Stop right after the first codon that is `TAA`, `TAG` or `TGA`. That codon is part of the gene, so count it first and then leave the loop.
3. **Find the most common codon.** There are only 4 × 4 × 4 = 64 codons, so an array of 64 counters is enough, with no need for a map. To turn a codon into a position from 0 to 63, read it as a number in base 4 with `A = 0`, `C = 1`, `G = 2`, `T = 3`.

Because `A < C < G < T`, the positions follow the alphabetical order of the codons. When you look for the largest counter from position 0 upwards and only replace the best on a **strictly** larger count, the first of any tied codons wins. That is the alphabetical tie-break.

To turn the winning position back into letters, undo the base-4 step: the first letter is `best / 16`, the second is `best / 4 % 4` and the last is `best % 4`.

## Tracing the example

Example 1: `CCATGAAAGGGAAATAGCC`.

- `indexOf("ATG")` is 2. The cuts are `ATG`, `AAA`, `GGG`, `AAA`, `TAG`.
- `TAG` is a stop codon, so the gene has 5 codons.
- The counters are `AAA` 2, and `ATG`, `GGG`, `TAG` 1 each. The largest count belongs to `AAA`.

The answer is `5 AAA`.

In example 3, `ATGCTAAGGTGA`, the cuts are `ATG`, `CTA`, `AGG`, `TGA`. The letters `TAA` are there, but they straddle two codons, so they don't count as a stop. The gene ends at `TGA`, which gives 4 codons.

## The code

```java
static String BASES = "ACGT";

static int index(String codon) {
  int n = 0;
  for (char base : codon.toCharArray()) n = n * 4 + BASES.indexOf(base);
  return n;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String dna = in.next();
  int[] counts = new int[64];
  int length = 0;
  for (int i = dna.indexOf("ATG"); i + 3 <= dna.length(); i += 3) {
    String codon = dna.substring(i, i + 3);
    counts[index(codon)]++;
    length++;
    if (codon.equals("TAA") || codon.equals("TAG") || codon.equals("TGA")) break;
  }

  int best = 0;
  for (int c = 1; c < 64; c++) if (counts[c] > counts[best]) best = c;
  String codon = "" + BASES.charAt(best / 16) + BASES.charAt(best / 4 % 4)
      + BASES.charAt(best % 4);
  System.out.println(length + " " + codon);
}
```

## Worth knowing

Cutting from the start of the gene in steps of 3 is what makes the split-across-two-codons case work automatically. You never look for the text `TAA` in the strand. You only compare the codons you actually cut.

The strand is read once, so this takes **O(n)** time.
