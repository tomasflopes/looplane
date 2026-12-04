# Unfair Shuffle

Listeners complain that the shuffle button "keeps playing the same songs". The developers decide that a shuffle is unfair whenever a song comes back **within `K` plays** of the last time it was played: that is, when it appears again among the `K` plays just before it.

Go through the play log and count every play that repeats a song from the previous `K` plays.

Your input has three lines: `K`, the number of plays, and the song IDs in the order they were played.

Example input:

```text
3
7
1 2 1 3 4 2 4
```

The third play (song 1) repeats the first play, 2 plays earlier, so it counts. The sixth play (song 2) last played 4 plays earlier, which is more than 3, so it does not count. The seventh play (song 4) last played 2 plays earlier, so it counts. The answer is `2`.
