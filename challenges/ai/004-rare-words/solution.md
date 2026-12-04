# Count first, then look at the counts

You cannot tell whether a word appears only once until you have read the whole text. So do it in two passes: first count every word in a `Map`, then count the entries whose value is 1.

```java
Scanner in = new Scanner(System.in);
String[] words = in.nextLine().split(" ");
Map<String, Integer> counts = new HashMap<>();
for (String word : words) {
  counts.put(word, counts.getOrDefault(word, 0) + 1);
}
int once = 0;
for (int count : counts.values()) {
  if (count == 1) once++;
}
System.out.println(once);
```

Counting words like this, and ignoring their order, is called a **bag of words**. It was one of the first ways computers represented text. **O(n)** time on average.
