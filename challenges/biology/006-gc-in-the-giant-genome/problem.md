# GC in the Giant Genome

Some organisms have [genomes](https://en.wikipedia.org/wiki/Genome) made by repeating one short [**motif**](https://en.wikipedia.org/wiki/Tandem_repeat) over and over. Imagine a genome that is the motif written again and again without end: for the motif `GATTACA`, it reads `GATTACAGATTACAGATTACA...` Positions are numbered from 1.

The [**GC content**](https://en.wikipedia.org/wiki/GC-content) of a stretch of DNA is the number of `G` and `C` bases in it. Biologists ask many questions of the form: how many `G` or `C` bases are in the stretch from position `l` to position `r`, both included?

Positions can be as large as 10¹⁸, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)).

Find the largest answer among all the questions, and the number of the first question that gives it. Questions are numbered from 1.

## Input

The first line is the motif. The second line says how many questions there are. Each line after that is one question: `l` and `r`, with `l` at most `r`.

## Output

Two numbers separated by a space: the largest GC count, then the number of the first question with that count.

## Example 1

```text
GATTACA
3
1 7
2 14
1 1000000000000000000
```

The motif `GATTACA` has two GC bases, the `G` at position 1 and the `C` at position 6.

- Question 1 covers exactly one copy of the motif: 2.
- Question 2 covers positions 2 to 14: `ATTACAGATTACA` has 3 GC bases (a `C`, then a `G`, then a `C`).
- Question 3 covers the first 10¹⁸ letters. The answer is 285714285714285715.

The largest is the third. The answer is `285714285714285715 3`.

## Example 2

```text
GC
3
1 3
4 4
2 5
```

The genome reads `GCGCGCGC...` and every base is a G or a C. The questions cover 3, 1 and 4 positions. The largest count is 4, from question 3. The answer is `4 3`.
