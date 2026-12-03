# Turning names into positions

Note names are hard to do arithmetic with, but their **positions** in the list are easy. Look up each note's index, add `K`, wrap with `% 12`, and look the name back up.

```java
String[] notes = {"C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"};
List<String> names = Arrays.asList(notes);

Scanner in = new Scanner(System.in);
int k = in.nextInt();
int n = in.nextInt();
StringJoiner out = new StringJoiner(" ");
for (int i = 0; i < n; i++) {
  int position = names.indexOf(in.next());
  out.add(notes[(position + k) % 12]);
}
System.out.println(out);
```

`StringJoiner` puts exactly one space **between** the notes, with none at the end. A trailing space would make the answer wrong. `indexOf` searches 12 names each time, which is fine here. A `Map<String, Integer>` would make each lookup instant. **O(n)** time.
