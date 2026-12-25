# Fever Episodes

A patient's [temperature](https://en.wikipedia.org/wiki/Human_body_temperature) was taken every hour during a long hospital stay, in degrees [Celsius](https://en.wikipedia.org/wiki/Celsius) with one decimal place. Any reading of 38.0 °C or higher counts as a [fever](https://en.wikipedia.org/wiki/Fever) reading.

Doctors care less about single readings than about **fever episodes**. An episode is a stretch of fever readings in a row. It starts with a fever reading that comes right after a normal one (or with the very first reading) and it ends as soon as a normal reading comes along. A single fever reading on its own is an episode of length 1.

How many fever episodes did the patient have and how many readings long was the longest one?

## Input

The first line says how many readings there are. The second line has the readings, in the order they were taken.

## Output

Two numbers separated by a space: the number of episodes, then the length of the longest one.

## Example 1

```text
8
36.8 38.0 38.4 37.9 39.1 38.2 38.0 37.0
```

Marking fever readings with an F and normal ones with a dot:

```text
36.8  38.0  38.4  37.9  39.1  38.2  38.0  37.0
 .     F     F     .     F     F     F     .
```

There are two episodes: `38.0 38.4` (2 readings) and `39.1 38.2 38.0` (3 readings). The answer is `2 3`.

## Example 2

```text
9
38.0 37.9 38.5 39.0 37.0 38.0 38.0 38.0 38.0
```

The episodes are `38.0` on its own, then `38.5 39.0`, then the last four readings. 37.9 is just under the line, so it ends the first episode. The answer is `3 4`.
