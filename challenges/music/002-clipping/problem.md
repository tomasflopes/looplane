# Clipping

A digital recording stores sound as a list of **samples**: numbers that can be positive or negative. When a sound is too loud, samples hit the recorder's limit and the sound **clips**, which makes a harsh crackle.

A sample is **clipped** when its size, ignoring the sign, is **at least** the limit `L`. A **clipping event** is a run of clipped samples **in a row**. A run can jump between positive and negative samples, like `31000 -31000`, and still be one event.

Submit two numbers: how many clipping events the recording has, and the length of the **longest** one.

Your input starts with `L`, then the number of samples, then the samples separated by spaces.

Example input:

```text
100
10
50 120 -130 40 100 99 -100 -100 -101 0
```

The clipped runs are `120 -130`, then `100`, then `-100 -100 -101`. `99` is just under the limit and ends the second run. The answer is `3 3`.
