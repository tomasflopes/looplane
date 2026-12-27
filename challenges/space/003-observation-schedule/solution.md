# Sort by end time, then take what fits

## The idea

The trick is a **greedy** rule: always pick the request that **ends earliest** among those that still fit. Finishing early leaves the most room for everything that comes after, so no other choice can do better.

1. Sort the requests by end minute. If two end together, the one that starts earlier goes first.
2. Keep `free`, the minute the telescope becomes free again. It starts at 0.
3. Go through the sorted requests. If a request starts at or after `free`, serve it: add 1 to the count and set `free` to its end.

Two lists would be awkward to sort together, so sort a list of **positions** instead. In Java that is an `Integer[]` of indexes sorted with a comparator that looks the start and end up in the arrays.

## Tracing the example

Example 2 has requests `0 10`, `0 5` and `5 10`. Sorted by end, the order is `0 5`, `5 10`, `0 10`.

| Request | free before | Starts at or after free? | Served? | free after |
| ------- | ----------- | ------------------------ | ------- | ---------- |
| 0 5     | 0           | yes                      | yes     | 5          |
| 5 10    | 5           | yes, touching is fine    | yes     | 10         |
| 0 10    | 10          | no, 0 is before 10       | no      | 10         |

Two requests were served and the last one ended at minute 10. The answer is 2 × 10 = `20`.

## The code

```java
Scanner in = new Scanner(System.in);
int[] minutes = in.tokens().mapToInt(Integer::parseInt).toArray();
int n = minutes.length / 2;      // two numbers on every line
int[] start = new int[n], end = new int[n];
for (int i = 0; i < n; i++) {
  start[i] = minutes[2 * i];
  end[i] = minutes[2 * i + 1];
}

Integer[] order = new Integer[n];
for (int i = 0; i < n; i++) order[i] = i;
Arrays.sort(order, (a, b) -> end[a] != end[b] ? end[a] - end[b] : start[a] - start[b]);

int count = 0, free = 0;
for (int i : order) {
  if (start[i] >= free) {
    count++;
    free = end[i];
  }
}
System.out.println(count * free);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

`order` is an `Integer[]` and not an `int[]` because `Arrays.sort` takes a comparator only for objects. After the loop `free` holds the end of the last served request, which is the other factor of the answer.

Sorting costs **O(n log n)** and the pass after it **O(n)**. Trying every combination of requests would grow much faster than that.
