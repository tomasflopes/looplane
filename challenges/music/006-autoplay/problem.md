# Autoplay

A music app has an **autoplay** mode: when a song ends, it plays the next one by itself. For every song, the app has already decided which song comes after it. That can be any song, even the same one again.

You start the app on song `S` and leave it running for `K` plays. The first play is song `S` itself. Work out:

1. Which song is playing on the `K`-th play.
2. How many seconds of music were played in total over all `K` plays.

`K` is between 10¹² and 10¹³, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)). The total seconds need one too.

## Input

The first line has `S` and `K`. Then comes one line for each song, starting from song 1: the number of the song that autoplay picks after it and the length of the song in seconds.

## Output

The number of the song on the `K`-th play, multiplied by the total seconds. It fits in a `long`.

## Example 1

```text
1 11
2 100
3 200
4 150
2 50
1 300
```

Song 1 is followed by song 2, song 2 by song 3, song 3 by song 4 and song 4 goes back to song 2. Starting from song 1, the plays are:

```text
1 2 3 4 2 3 4 2 3 4 2
```

The 11th play is song 2. Song 1 played once (100 seconds), the run `2 3 4` played three times (3 × 400 seconds) and then song 2 once more (200 seconds). That's 100 + 1200 + 200 = 1500 seconds. The answer is 2 × 1500 = `3000`.

## Example 2

```text
3 7
1 60
3 90
2 120
```

Song 3 is followed by song 2 and song 2 by song 3, so the plays go `3 2 3 2 3 2 3`. Song 3 played 4 times and song 2 played 3 times: 4 × 120 + 3 × 90 = 750 seconds. The answer is 3 × 750 = `2250`.

## Example 3

```text
1 2
2 100
3 200
3 50
```

Only 2 plays: song 1, then song 2. The answer is 2 × 300 = `600`.
