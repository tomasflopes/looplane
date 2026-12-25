# Heart Rate Alarms

A [bedside monitor](https://en.wikipedia.org/wiki/Monitoring_%28medicine%29) records a patient's [heart rate](https://en.wikipedia.org/wiki/Heart_rate) in beats per minute (bpm). A resting heart rate between 60 and 100 bpm, including 60 and 100 themselves, is normal. Anything below 60 or above 100 sets off an alarm.

How many readings set off an alarm?

## Input

The first line says how many readings there are. The second line has the readings, separated by spaces.

## Output

The number of readings that set off an alarm.

## Example

```text
6
72 58 100 101 60 45
```

58, 101 and 45 are outside the normal range. 60 and 100 are right on the edge, so they're still normal. The answer is `3`.
