# Gene Reader

[DNA](https://en.wikipedia.org/wiki/DNA) is written with four letters, `A`, `C`, `G` and `T`. A strand of DNA is a long string of them. Somewhere inside it is a [**gene**](https://en.wikipedia.org/wiki/Gene) and a [cell](https://en.wikipedia.org/wiki/Cell_%28biology%29) reads a gene three letters at a time. Each group of three letters is called a [**codon**](https://en.wikipedia.org/wiki/Genetic_code).

Here is how to find and read the gene:

1. The gene **starts** at the first place in the strand where [`ATG`](https://en.wikipedia.org/wiki/Start_codon) appears. That can be anywhere, not just at a position that's a multiple of 3.
2. From there, cut the strand into codons: `ATG` first, then the next three letters, then the next three and so on.
3. The gene **ends** at the first [**stop codon**](https://en.wikipedia.org/wiki/Stop_codon) you cut out: `TAA`, `TAG` or `TGA`. The stop codon is the last codon of the gene.

Only the codons you actually cut out count. If the letters `TAA` appear in the strand but are split across two codons, like `CTA AGG`, that is not a stop.

Work out how many codons the gene has, counting `ATG` and the stop codon and which codon appears most often in it. If several codons tie, pick the one that comes first in alphabetical order.

## Input

One line of DNA. It always contains a complete gene.

## Output

The number of codons, then the most common codon, separated by a space.

## Example 1

```text
CCATGAAAGGGAAATAGCC
```

The first `ATG` comes after `CC`. Cutting from there:

```text
CC | ATG AAA GGG AAA TAG | CC
```

`TAG` is a stop codon, so the gene is 5 codons long. `AAA` appears twice and everything else once. The answer is `5 AAA`.

## Example 2

```text
TTATGTAGATGCCC
```

The gene starts at the first `ATG` and the very next codon is `TAG`, a stop. So the gene is just `ATG TAG`, 2 codons. They appear once each and `ATG` comes first alphabetically. The second `ATG` in the strand doesn't matter. The answer is `2 ATG`.

## Example 3

```text
ATGCTAAGGTGA
```

The codons are `ATG CTA AGG TGA`. The letters `TAA` appear across `CTA` and `AGG`, but that's not a codon, so the gene carries on until `TGA`. All four codons appear once and `AGG` is first alphabetically. The answer is `4 AGG`.
