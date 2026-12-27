# Longest Silence

[Mission control](https://en.wikipedia.org/wiki/Mission_control_center) logs every radio message from a spacecraft with its [**mission elapsed time**](https://en.wikipedia.org/wiki/Mission_Elapsed_Time), written as `HH:MM:SS`: the hours, minutes and seconds since launch. A gap between two messages that follow each other is a **silence**.

Find the longest silence, in seconds, and the mission time at which it began. A silence begins at the time of the earlier of its two messages. If several silences are equally long, report the earliest one.

To compare times easily, turn each one into a count of seconds. For example `01:30:15` is 1 × 3600 + 30 × 60 + 15 = 5415 seconds.

## Input

One line with the times of the messages in order, separated by spaces. Two messages can share the same time. There are always at least two messages.

## Output

The longest silence in seconds, multiplied by the mission time at which it began, also in seconds.

## Example 1

```text
00:00:10 00:01:00 00:01:30 00:05:00
```

The messages are at 10, 60, 90 and 300 seconds, so the silences are 50, 30 and 210 seconds. The longest is 210 seconds and it began at 90 seconds. The answer is 210 × 90 = `18900`.

## Example 2

```text
01:00:00 01:00:00 02:30:15
```

The first two messages arrive together, so that silence is 0 seconds. The second silence goes from 3600 to 9015 seconds, which is 5415 seconds long. The answer is 5415 × 3600 = `19494000`.

## Example 3

```text
00:00:10 00:00:30 00:00:50
```

Both silences last 20 seconds. We take the earlier one, which began at 10 seconds. The answer is 20 × 10 = `200`.
