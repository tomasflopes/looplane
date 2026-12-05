# Compare position by position

## The idea

Compare the two strands position by position with one index `i`. Keep a `run` counter, the number of matching positions in a row ending here.

- If the letters are equal, add 1 to `run` and update the longest.
- Otherwise it is a mutation: add 1 to the mutation count, and reset `run` to 0. To see if it was a transition, check the pair. Both orders of `A`/`G` and both orders of `C`/`T` are transitions, so a small helper that returns the other base of the same kind makes the test easy: the mutation is a transition when the sample letter equals the helper's answer for the reference letter.

## Tracing the example

Example 2: reference `AAGG`, sample `GACA`.

| Position | Reference | Sample | Result       | Mutations | Transitions | run | longest |
| -------- | --------- | ------ | ------------ | --------- | ----------- | --- | ------- |
| 1        | A         | G      | transition   | 1         | 1           | 0   | 0       |
| 2        | A         | A      | match        | 1         | 1           | 1   | 1       |
| 3        | G         | C      | transversion | 2         | 1           | 0   | 1       |
| 4        | G         | A      | transition   | 3         | 2           | 0   | 1       |

The answer is `3 2 1`.

## The code

```java
static char sameKind(char base) {
  return switch (base) {
    case 'A' -> 'G';
    case 'G' -> 'A';
    case 'C' -> 'T';
    default -> 'C';
  };
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String reference = in.next();
  String sample = in.next();
  int mutations = 0, transitions = 0, run = 0, longest = 0;
  for (int i = 0; i < reference.length(); i++) {
    char was = reference.charAt(i), now = sample.charAt(i);
    if (was == now) {
      run++;
      longest = Math.max(longest, run);
    } else {
      mutations++;
      if (sameKind(was) == now) transitions++;
      run = 0;
    }
  }
  System.out.println(mutations + " " + transitions + " " + longest);
}
```

## Worth knowing

A strand with no mutations at all has a longest stretch equal to its whole length, which the same loop handles. Every position is looked at once: **O(n)** time.
