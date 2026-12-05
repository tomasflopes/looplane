# Whole copies plus a prefix of one more

## The idea

Stepping through up to 10¹⁸ letters is out of the question. The genome repeats, so most of the work can be skipped.

**Counting from the start.** Let `upTo(x)` be the number of GC bases in the first `x` letters of the genome. One copy of the motif has `gc` such bases and length `P`. The first `x` letters are `x / P` whole copies plus the first `x % P` letters of one more copy, so:

```text
upTo(x) = (x / P) × gc + prefix[x % P]
```

where `prefix[i]` is the number of GC bases among the first `i` letters of the motif. Build `prefix` once, with one pass over the motif.

**A stretch.** The bases from `l` to `r` are everything up to `r` minus everything before `l`:

```text
count = upTo(r) - upTo(l - 1)
```

Compute that for each question and keep the largest, replacing only on a strictly larger count so the first such question stays.

## Tracing the example

The motif `GATTACA` has `P = 7`, and `prefix` is `0 1 1 1 1 1 2 2`, so `gc = 2`. For example, `prefix[6] = 2` because the first six letters `GATTAC` contain a G and a C.

Question 2, positions 2 to 14:

- `upTo(14) = (14 / 7) × 2 + prefix[0] = 4 + 0 = 4`
- `upTo(1) = (1 / 7) × 2 + prefix[1] = 0 + 1 = 1`
- count = 4 - 1 = 3

Question 3, positions 1 to 10¹⁸. Since 10¹⁸ = 142857142857142857 × 7 + 1:

- `upTo(10¹⁸) = 142857142857142857 × 2 + prefix[1] = 285714285714285714 + 1 = 285714285714285715`
- `upTo(0) = 0`

So question 3 gives 285714285714285715, the largest. The answer is `285714285714285715 3`.

## The code

```java
static long upTo(long x, int period, long[] prefix) {
  return x / period * prefix[period] + prefix[(int) (x % period)];
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String motif = in.next();
  int period = motif.length();
  long[] prefix = new long[period + 1];
  for (int i = 0; i < period; i++) {
    char base = motif.charAt(i);
    prefix[i + 1] = prefix[i] + (base == 'G' || base == 'C' ? 1 : 0);
  }

  int q = in.nextInt();
  long best = -1;
  int bestQuery = 0;
  for (int i = 1; i <= q; i++) {
    long left = in.nextLong(), right = in.nextLong();
    long count = upTo(right, period, prefix) - upTo(left - 1, period, prefix);
    if (count > best) {
      best = count;
      bestQuery = i;
    }
  }
  System.out.println(best + " " + bestQuery);
}
```

## Worth knowing

A count can be as big as 10¹⁸, which fits in a `long`. Every question takes a few divisions, so the work is **O(motif + questions)**, however long the genome is.
