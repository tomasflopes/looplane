# Autoplay

A music app has an **autoplay** mode: when a song ends, it plays the next one by itself. Each song has exactly one song that autoplay picks after it. That song can be any song, including itself.

You start the app on song `S` and leave it running for **`K` plays**. The first play is song `S`. Find two things:

1. Which song is the **`K`-th** play.
2. How many **seconds** of music were played in total over the `K` plays.

`K` is huge, around **10¹⁵**. A loop that plays one song per step would need **days**, even at a billion steps per second. You need a smarter way.

Your input starts with the number of songs, `S` and `K`. Then comes one line per song, from song 1 up: the song autoplay picks after it, and the song's length in seconds. Submit the song number and the total seconds.

Example input:

```text
5 1 11
2 100
3 200
4 150
2 50
1 300
```

The plays go `1 2 3 4 2 3 4 2 3 4 2`. The 11th play is song 2. Song 1 is played once and the loop `2 3 4`, worth 400 seconds, is played 3 times plus one more song 2. That is 100 + 3 × 400 + 200 = 1500 seconds. The answer is `2 1500`.

The total can be larger than an `int` holds.
