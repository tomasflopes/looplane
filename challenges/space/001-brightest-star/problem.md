# Brightest Star

A [telescope](https://en.wikipedia.org/wiki/Telescope) has logged the [brightness](https://en.wikipedia.org/wiki/Photometry_%28astronomy%29) of every star in a patch of sky as a whole number. The bigger the number, the brighter the star. Which star is the brightest, and where is it in the list?

If several stars share the highest brightness, give the first of them. Positions are numbered from 1.

## Input

The first line says how many stars there are. The second line has their brightness values, separated by spaces.

## Output

Two numbers separated by a space: the highest brightness, then its position in the list.

## Example

```text
5
12 40 7 40 19
```

The highest brightness is 40. It first appears at position 2, and the 40 at position 4 doesn't count because it comes later. The answer is `40 2`.

Your real input has between 600 and 900 stars, so you will want a program to read it.
