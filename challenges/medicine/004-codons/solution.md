# Stepping through a string in chunks

Move through the string three characters at a time with `i += 3`, and take each codon with `substring(i, i + 3)`. Count them in a map, then pick the winner with the alphabetical tie-break.

```java
Scanner in = new Scanner(System.in);
String dna = in.next();
Map<String, Integer> counts = new HashMap<>();
for (int i = 0; i + 3 <= dna.length(); i += 3) {
  String codon = dna.substring(i, i + 3);
  counts.put(codon, counts.getOrDefault(codon, 0) + 1);
}

String best = null;
int bestCount = 0;
for (Map.Entry<String, Integer> entry : counts.entrySet()) {
  String codon = entry.getKey();
  int count = entry.getValue();
  if (count > bestCount || (count == bestCount && codon.compareTo(best) < 0)) {
    best = codon;
    bestCount = count;
  }
}
System.out.println(best);
```

There are only 4 × 4 × 4 = 64 possible codons, so you could also use an array of 64 counters. **O(n)** time.
