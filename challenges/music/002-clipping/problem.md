# Clipping

A [digital recording](https://en.wikipedia.org/wiki/Digital_recording) stores sound as a long list of [**samples**](https://en.wikipedia.org/wiki/Sampling_%28signal_processing%29), numbers that can be positive or negative. Loud sounds have samples far from 0. Every recorder has a limit and when the sound is too loud the samples hit that limit and get cut off. That's called [**clipping**](https://en.wikipedia.org/wiki/Clipping_%28audio%29) and you hear it as a harsh crackle.

A sample is **clipped** if its size, ignoring the sign, is at least the limit `L`. So with `L = 100`, both `100` and `-130` are clipped, but `99` isn't.

A **clipping event** is a run of clipped samples one after another. The run can switch between positive and negative and still be one event: `120 -130` is a single event of length 2. Count the clipping events and find the length of the longest one.

## Input

The first line is `L`. The second line says how many samples there are and the third has the samples, separated by spaces.

## Output

Two numbers separated by a space: the number of clipping events, then the length of the longest.

## Example 1

```text
100
10
50 120 -130 40 100 99 -100 -100 -101 0
```

Marking clipped samples with a `C`:

```text
50  120  -130  40  100  99  -100  -100  -101  0
     C     C        C        C     C     C
```

The events are `120 -130`, then `100`, then `-100 -100 -101`. The `99` is just under the limit, so it separates the second and third events. The answer is `3 3`.

## Example 2

```text
50
6
-50 50 49 -60 0 70
```

The events are `-50 50`, `-60` and `70`. The answer is `3 2`.
