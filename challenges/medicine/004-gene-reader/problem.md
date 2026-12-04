# Gene Reader

A strand of DNA is a long string of the letters `A`, `C`, `G` and `T`. A **gene** inside it is read in groups of three letters, called **codons**:

1. The gene **starts** at the first place where `ATG` appears in the strand. It can start at any position, not just a multiple of 3.
2. From there, read codons three letters at a time: `ATG`, then the next three letters, and so on.
3. The gene **ends** with the first **stop codon** read this way: `TAA`, `TAG` or `TGA`. The stop codon is part of the gene. A stop codon that is split across two codons does not count.

Work out how many codons the gene has, including `ATG` and the stop codon, and which codon appears **most often** in it. If several codons are tied, choose the one that comes first alphabetically. Submit both on one line, separated by one space.

Your input is one line of DNA. It always contains a complete gene.

Example input:

```text
CCATGAAAGGGAAATAGCC
```

The gene starts at the `ATG` after `CC`. Its codons are `ATG AAA GGG AAA TAG`: 5 codons, and `AAA` appears twice. The answer is `5 AAA`.
