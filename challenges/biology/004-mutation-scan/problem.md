# Mutation Scan

A [sequencing](https://en.wikipedia.org/wiki/DNA_sequencing) lab compares a patient's [DNA](https://en.wikipedia.org/wiki/DNA) sample with a [**reference**](https://en.wikipedia.org/wiki/Reference_genome) strand. The two have the same length and are lined up letter by letter. A position where the two letters differ is a [**point mutation**](https://en.wikipedia.org/wiki/Point_mutation).

Mutations come in two families:

- A [**transition**](https://en.wikipedia.org/wiki/Transition_%28genetics%29) swaps a base for the other base of the same kind: `A` and `G` are swapped with each other, and so are `C` and `T`.
- Any other change is a [**transversion**](https://en.wikipedia.org/wiki/Transversion): for example `A` becoming `C` or `T`, or `C` becoming `A` or `G`.

The lab reports three things: the number of mutations, how many of them are transitions, and the length of the longest **stretch without mutations**, which is the most positions in a row where the sample matches the reference.

## Input

Two lines of the same length: the reference strand, then the sample strand.

## Output

Multiply the three numbers: the number of mutations, the number of transitions and the length of the longest stretch without mutations.

## Example 1

```text
ACGTACGT
ACGAACAT
```

| Position  | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   |
| --------- | --- | --- | --- | --- | --- | --- | --- | --- |
| Reference | A   | C   | G   | T   | A   | C   | G   | T   |
| Sample    | A   | C   | G   | A   | A   | C   | A   | T   |
| Same?     | yes | yes | yes | no  | yes | yes | no  | yes |

Position 4 is T changing to A, which is a transversion. Position 7 is G changing to A, which is a transition. The matching stretches have lengths 3, 2 and 1. The answer is 2 × 1 × 3 = `6`.

## Example 2

```text
AAGG
GACA
```

Position 1 is A becoming G (a transition). Position 2 matches. Position 3 is G becoming C (a transversion). Position 4 is G becoming A (a transition). That's 3 mutations, 2 transitions, and the only stretch of matches has length 1. The answer is 3 × 2 × 1 = `6`.
