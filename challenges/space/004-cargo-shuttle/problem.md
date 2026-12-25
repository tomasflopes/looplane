# Cargo Shuttle

A small [shuttle](https://en.wikipedia.org/wiki/Uncrewed_spacecraft#Cargo_spacecraft) carries crates up to a [space station](https://en.wikipedia.org/wiki/Space_station). On each trip it can take **at most two crates**, and their [masses](https://en.wikipedia.org/wiki/Mass) together must not be more than the shuttle's limit `L`. A crate can go up on its own too.

Every crate is light enough to fly alone. What is the smallest number of trips needed to carry all the crates?

## Input

The first line is the limit `L`. The second line says how many crates there are and the third line has their masses, separated by spaces.

## Output

The smallest number of trips.

## Example 1

```text
100
5
70 50 80 30 20
```

Sorted, the masses are 20, 30, 50, 70 and 80. The 80 can go with the 20 (exactly 100) and the 70 with the 30 (exactly 100). The 50 goes alone, for 3 trips in total. The answer is `3`.

## Example 2

```text
10
4
6 6 6 6
```

No two crates fit together, since 6 + 6 = 12 is over the limit. Each one flies alone. The answer is `4`.

## Example 3

```text
10
5
5 5 5 5 5
```

Two pairs of 5 + 5 fit exactly, and the fifth crate flies alone. The answer is `3`.
