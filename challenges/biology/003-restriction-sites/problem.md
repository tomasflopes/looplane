# Restriction Sites

A [**restriction enzyme**](https://en.wikipedia.org/wiki/Restriction_enzyme) cuts [DNA](https://en.wikipedia.org/wiki/DNA) wherever it finds a particular short pattern of [bases](https://en.wikipedia.org/wiki/Nucleotide_base), called its [**site**](https://en.wikipedia.org/wiki/Restriction_site). Before an experiment, biologists want to know how many sites a strand contains and where the first one is.

Occurrences are allowed to **overlap**. In the strand `AAAA`, the pattern `AA` appears three times: at positions 1, 2 and 3. Positions are numbered from 1.

## Input

The first line is the pattern. The second line is the strand.

## Output

Two numbers separated by a space: how many times the pattern appears, then the position where it first appears. If it never appears, the second number is 0.

## Example 1

```text
GAATTC
GAATTCGAATTC
```

The pattern appears at position 1 and at position 7. The answer is `2 1`.

## Example 2

```text
AA
AAAA
```

The pattern fits at positions 1, 2 and 3, overlapping itself. The answer is `3 1`.

## Example 3

```text
GG
ACGT
```

There is no `GG` in the strand. The answer is `0 0`.
