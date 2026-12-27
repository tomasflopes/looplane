# Base Count

[DNA](https://en.wikipedia.org/wiki/DNA) is written with four letters, called [**bases**](https://en.wikipedia.org/wiki/Nucleotide_base): `A`, `C`, `G` and `T`. A strand of DNA is a long string made of these letters.

A lab wants to know the makeup of a strand. How many times does each base appear?

## Input

One line with the strand.

## Output

Multiply the number of `A`s by 1, the number of `C`s by 2, the number of `G`s by 3 and the number of `T`s by 4, and add up the results.

## Example

```text
ACGTTA
```

There are two `A`s, one `C`, one `G` and two `T`s. The answer is 2 × 1 + 1 × 2 + 1 × 3 + 2 × 4 = `15`.

Your real input has between 1000 and 1500 letters, so you will want a program to read it.
