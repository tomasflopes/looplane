# Counting with a map

You do not know the colours in advance, so use a `Map` from colour to count. Then look through the map for the winner, breaking ties alphabetically with `compareTo`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
Map<String, Integer> counts = new HashMap<>();
for (int i = 0; i < n; i++) {
  String colour = in.next();
  counts.put(colour, counts.getOrDefault(colour, 0) + 1);
}

String best = null;
int bestCount = 0;
for (Map.Entry<String, Integer> entry : counts.entrySet()) {
  String colour = entry.getKey();
  int count = entry.getValue();
  if (count > bestCount || (count == bestCount && colour.compareTo(best) < 0)) {
    best = colour;
    bestCount = count;
  }
}
System.out.println(best);
```

A `HashMap` has no fixed order, so the tie rule has to be in the comparison itself. Counting is **O(n)**.
