# Sort, then pair the heaviest with the lightest

## The idea

Sort the masses. Now think about the **heaviest** crate. It has to fly in some trip, and the best partner it can have is the **lightest** crate left, since that one is the most likely to fit.

- If the heaviest and the lightest fit together, send them as a pair.
- If they don't, nothing fits with the heaviest crate, so it flies alone.

Two positions, `low` and `high`, start at the two ends of the sorted list and move inwards. Each step is one trip:

1. If `low < high` and `mass[low] + mass[high] <= limit`, the lightest crate goes along: `low++`.
2. The heaviest crate always leaves: `high--`.
3. Count the trip.

Stop when the positions cross.

## Tracing the example

Example 1, sorted: `20 30 50 70 80`, with `L = 100`.

| low          | high         | Pair           | Fits? | Trips |
| ------------ | ------------ | -------------- | ----- | ----- |
| 20 (index 0) | 80 (index 4) | 20 + 80 = 100  | yes   | 1     |
| 30 (index 1) | 70 (index 3) | 30 + 70 = 100  | yes   | 2     |
| 50 (index 2) | 50 (index 2) | one crate left | alone | 3     |

The answer is `3`.

## The code

```java
Scanner in = new Scanner(System.in);
int limit = in.nextInt();
int[] mass = in.tokens().mapToInt(Integer::parseInt).toArray();
Arrays.sort(mass);

int low = 0, high = mass.length - 1, trips = 0;
while (low <= high) {
  if (low < high && mass[low] + mass[high] <= limit) low++;
  high--;
  trips++;
}
System.out.println(trips);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

The `low < high` test matters when only one crate is left: it can't be paired with itself. A pair that adds up to exactly the limit is allowed, which is why the comparison is `<=`.

Sorting is **O(n log n)** and the two positions walk the list once: **O(n)**.
