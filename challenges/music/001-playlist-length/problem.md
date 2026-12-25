# Playlist Length

A [streaming app](https://en.wikipedia.org/wiki/Music_streaming_service) shows how long a [playlist](https://en.wikipedia.org/wiki/Playlist) is as `H:MM:SS`: hours, then minutes, then seconds. Minutes and seconds always have two digits, so 5 minutes is written `05`. Hours have as many digits as they need, with no extra zeros in front.

You have the length of every track in a huge playlist, in seconds. Add them up and give the total in that format.

## Input

The first line says how many tracks there are. The second line has each track's length in seconds.

## Output

The total length, as `H:MM:SS`.

## Example

```text
3
200 185 3600
```

The total is 3985 seconds. That's 1 hour (3600 seconds), with 385 seconds left over, which is 6 minutes and 25 seconds. The answer is `1:06:25`.
