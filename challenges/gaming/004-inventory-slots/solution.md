# Round up per type, then add

## The idea

Keep an array `count` with the number of items the player has of each type. For each event:

1. Update the count: add for `+`, subtract for `-`, and never let it go below 0.
2. Work out the slots in use right now. For each type, the slots are `(count + stack - 1) / stack`, which is `count / stack` rounded up using whole numbers. Add them over all types.
3. Keep the largest such total seen so far.

After the last event, the slots in use are the answer's second number.

The only subtle point is the drop: clamp with `Math.max(0, count - amount)`, so dropping more than you have empties the stack and does not go negative.

## Tracing the example

Example 2 has one type with stack size 10.

| Event   | Items | Slots             | Peak |
| ------- | ----- | ----------------- | ---- |
| `+ 1 5` | 5     | (5 + 9) / 10 = 1  | 1    |
| `+ 1 6` | 11    | (11 + 9) / 10 = 2 | 2    |
| `- 1 2` | 9     | (9 + 9) / 10 = 1  | 2    |

The peak is 2 and the final count is 1. The answer is `2 1`.

## The code

```java
static int[] stack;
static int[] count;

static int slotsInUse() {
  int slots = 0;
  for (int t = 0; t < stack.length; t++) slots += (count[t] + stack[t] - 1) / stack[t];
  return slots;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int types = in.nextInt();
  stack = new int[types];
  count = new int[types];
  for (int t = 0; t < types; t++) stack[t] = in.nextInt();
  int n = in.nextInt();
  int peak = 0;
  for (int i = 0; i < n; i++) {
    String kind = in.next();
    int type = in.nextInt() - 1;
    int amount = in.nextInt();
    if (kind.equals("+")) count[type] += amount;
    else count[type] = Math.max(0, count[type] - amount);
    peak = Math.max(peak, slotsInUse());
  }
  System.out.println(peak + " " + slotsInUse());
}
```

## Worth knowing

Types are numbered from 1 in the input but arrays start at 0, hence the `- 1`. Adding `stack - 1` before the division rounds up for whole numbers, and gives 0 when `count` is 0.

Each event costs one pass over the types, so the work is **O(events × types)**.
