# Sort, then count the runs

Lower-case the text and split it on anything that is not a letter. After sorting, equal words sit next to each other, so each different word is one **run**. A run of length 1 is a word used once.

```java
Scanner in = new Scanner(System.in);
String text = in.nextLine().toLowerCase();
List<String> words = new ArrayList<>();
for (String w : text.split("[^a-z]+")) {
  if (!w.isEmpty()) words.add(w);
}
Collections.sort(words);

int once = 0, distinct = 0;
int i = 0;
while (i < words.size()) {
  int j = i;
  while (j < words.size() && words.get(j).equals(words.get(i))) j++;
  distinct++;
  if (j - i == 1) once++;
  i = j;
}
System.out.println(once + " " + distinct);
```

Watch the empty string: when the text starts with a quote, `split` returns an empty first piece, which is not a word. Sorting costs **O(n log n)**, and the run count is one more pass.
