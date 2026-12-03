# Personal Bests

During a session, the team radio shouts "personal best!" every time the driver sets a lap that is **strictly faster** than every lap before it. The very first lap always counts as a personal best.

How many times does the radio shout?

The first line of your input is how many lap times follow. The second line has the lap times in milliseconds, in the order they were driven.

Example input:

```text
6
90500 91200 89900 89900 88100 90000
```

The personal bests are `90500`, `89900` (the first one) and `88100`. The second `89900` only equals the best, so it does not count. The answer is `3`.
