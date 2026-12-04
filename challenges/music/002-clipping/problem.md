# Clipping

Digital audio is a long list of **samples**: numbers that describe the position of the speaker at each instant. CD-quality audio stores every sample in 16 bits, so a sample must be between **−32768 and 32767**, inclusive.

A sound engineer boosted the volume of a recording too much. Any sample outside that range cannot be stored and gets cut off at the limit. This is called **clipping**, and it sounds harsh. Count how many samples will clip.

The first line of your input is how many samples follow. The second line has the samples, separated by spaces.

Example input:

```text
6
100 32767 32768 -32768 -32769 -40000
```

`32767` and `-32768` are exactly at the limits, so they are fine. `32768`, `-32769` and `-40000` clip. The answer is `3`.
