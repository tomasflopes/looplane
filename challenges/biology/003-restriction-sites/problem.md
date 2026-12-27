# Restriction Sites

A [**restriction enzyme**](https://en.wikipedia.org/wiki/Restriction_enzyme) cuts [DNA](https://en.wikipedia.org/wiki/DNA) wherever it finds a particular short pattern of [bases](https://en.wikipedia.org/wiki/Nucleotide_base), called its [**site**](https://en.wikipedia.org/wiki/Restriction_site). Before an experiment, biologists want to know where all the sites of a strand are.

Occurrences are allowed to **overlap**. In the strand `AAAA`, the pattern `AA` appears three times: at positions 1, 2 and 3. Positions are numbered from 1.

## Input

The first line is the pattern. The second line is the strand.

## Output

The sum of all the positions where the pattern appears, or 0 if it never appears.

## Example 1

```text
GAATTC
GAATTCGAATTC
```

The pattern appears at position 1 and at position 7. The answer is 1 + 7 = `8`.

## Example 2

```text
AA
AAAA
```

The pattern fits at positions 1, 2 and 3, overlapping itself. The answer is 1 + 2 + 3 = `6`.

## Example 3

```text
GG
ACGT
```

There is no `GG` in the strand. The answer is `0`.
