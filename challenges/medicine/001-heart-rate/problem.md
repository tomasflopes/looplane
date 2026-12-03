# Heart Rate Alarms

A hospital monitor records a patient's heart rate in beats per minute (bpm). A resting heart rate from **60 to 100 bpm, inclusive**, is normal. Anything below 60 or above 100 sets off an alarm.

How many readings set off an alarm?

The first line of your input is how many readings follow. The second line has the readings, separated by spaces.

Example input:

```text
6
72 58 100 101 60 45
```

The readings 58, 101 and 45 are outside the range. 60 and 100 are still normal. The answer is `3`.
