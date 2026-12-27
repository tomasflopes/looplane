# Observation Schedule

An [observatory](https://en.wikipedia.org/wiki/Observatory) has one [telescope](https://en.wikipedia.org/wiki/Telescope) and a pile of requests from astronomers. Each request asks for the telescope from minute `start` to minute `end` of the night. The telescope can only serve one request at a time, and it can start a new one at the very minute the previous one ends.

The observatory wants to serve as many requests as it possibly can. How many is that, and at which minute does the last chosen observation end? If there are several ways to serve that many, use the one that ends earliest.

## Input

Each line is one request: its start minute and its end minute.

## Output

The largest number of requests that can be served, multiplied by the end minute of the last of them.

## Example 1

```text
1 4
3 5
0 6
5 7
3 9
5 9
6 10
8 11
8 12
2 14
12 16
```

One best plan is to serve `1-4`, then `5-7`, then `8-11`, then `12-16`. That's 4 requests and the last ends at minute 16. No plan can fit 5. The answer is 4 × 16 = `64`.

## Example 2

```text
0 10
0 5
5 10
```

Taking the long request `0-10` fills the whole night with one observation. It is better to serve `0-5` and then `5-10`, which are allowed to touch. The answer is 2 × 10 = `20`.
