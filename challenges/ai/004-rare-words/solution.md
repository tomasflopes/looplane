# Sort the words, then count the runs

## The idea

First tidy the text. Make it lowercase with `toLowerCase()`, then split it on anything that is not a letter with `split("[^a-z]+")`. The pattern `[^a-z]+` means "one or more characters that are not a lowercase letter", so spaces, commas and quotes all act as separators.

If the text starts with a quote or a space, `split` hands back an empty first piece. It is not a word, so skip empty pieces when you build the list.

Next, **sort** the list. After sorting, equal words sit next to each other, so each different word forms one **run**. Walk through the list: at the start `i` of a run, move `j` forward while the words are equal. The run has length `j - i`. Each run is one different word, and a run of length 1 is a word that appears once.

## Tracing the example

Take `The cat saw the dog. A dog, a CAT? No!`.

Tidied and sorted, the words are:

```text
a a cat cat dog dog no saw the the
```

| Run | Length | Counts as                    |
| --- | ------ | ---------------------------- |
| a   | 2      | different word               |
| cat | 2      | different word               |
| dog | 2      | different word               |
| no  | 1      | different word, appears once |
| saw | 1      | different word, appears once |
| the | 2      | different word               |

That is 6 different words, 2 of them appearing once. The answer is 2 × 6 = `12`.

## The code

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
System.out.println(once * distinct);
```

## Worth knowing

Sorting costs **O(n log n)** and the run count is one more pass over the list.
