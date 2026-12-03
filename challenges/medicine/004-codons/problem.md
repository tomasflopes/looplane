# Codon Count

A strand of DNA is a long string made of the letters `A`, `C`, `G` and `T`. Cells read it in groups of **three letters** called **codons**, starting at the first letter: letters 1 to 3 are the first codon, letters 4 to 6 the second, and so on. The groups never overlap.

Find the codon that appears **most often**. If several codons are tied, submit the one that comes **first in alphabetical order**.

Your input is one line of DNA. Its length is always a multiple of 3. Submit the codon, for example `GAT`.

Example input:

```text
ATGCCAATGGGTCCAATG
```

The codons are `ATG CCA ATG GGT CCA ATG`. `ATG` appears three times, so the answer is `ATG`.
