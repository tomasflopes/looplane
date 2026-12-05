# Remember where each song was last played

Song numbers are small, so an array of size `S + 1` can store, for each song, the position where it was **last played** (or -1 if never).

- A play is a repeat if its song has a last position.
- For the fresh stretch, keep a window that ends at the current play and starts at `start`. If the current song was last played **inside** the window, the window must start just after that play.

```java
Scanner in = new Scanner(System.in);
int S = in.nextInt(), n = in.nextInt();
int[] last = new int[S + 1];
Arrays.fill(last, -1);
int repeats = 0, longest = 0, start = 0;
for (int i = 0; i < n; i++) {
  int song = in.nextInt();
  if (last[song] >= 0) repeats++;
  if (last[song] >= start) start = last[song] + 1;
  last[song] = i;
  longest = Math.max(longest, i - start + 1);
}
System.out.println(repeats + " " + longest);
```

The check `last[song] >= start` matters. A song last played **before** the window started is not a repeat inside it, so moving `start` back to it would shrink the window by mistake. Checking every pair of plays would be **O(n²)**. This is one pass, **O(n)**.
