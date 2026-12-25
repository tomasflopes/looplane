# Reverse Complement

[DNA](https://en.wikipedia.org/wiki/DNA) is a [double strand](https://en.wikipedia.org/wiki/Nucleic_acid_double_helix). Every base on one strand is paired with a [**partner**](https://en.wikipedia.org/wiki/Base_pair) on the other strand, and the pairs are always the same: `A` pairs with `T`, and `C` pairs with `G`.

A strand is always read in [one direction](https://en.wikipedia.org/wiki/Directionality_%28molecular_biology%29), but the second strand runs the other way. To write the second strand in its own reading direction, take the partner of every base of the first strand and then write the result **backwards**. This is called the [**reverse complement**](https://en.wikipedia.org/wiki/Complementarity_%28molecular_biology%29).

For example, take the strand `ATGC`. The partners, base by base, are `TACG`. Written backwards, that is `GCAT`.

## Input

One line with a strand.

## Output

The reverse complement of the strand, on one line.

## Example 1

```text
ATGC
```

The partners are `TACG`, and backwards that is `GCAT`. The answer is `GCAT`.

## Example 2

```text
AACCG
```

The partners are `TTGGC`, and backwards that is `CGGTT`. The answer is `CGGTT`.

## Example 3

```text
GATTACA
```

The partners are `CTAATGT`, and backwards that is `TGTAATC`. The answer is `TGTAATC`.
