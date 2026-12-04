# Remembering when, not just whether

For each play you need to know **when** that song last played. A `Map` from song ID to the position of its last play answers that instantly. The gap between the two positions tells you whether it was too soon.

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
int n = in.nextInt();
Map<Integer, Integer> lastSeen = new HashMap<>();
int repeats = 0;
for (int i = 0; i < n; i++) {
  int song = in.nextInt();
  Integer last = lastSeen.get(song);
  if (last != null && i - last <= k) {
    repeats++;
  }
  lastSeen.put(song, i);
}
System.out.println(repeats);
```

Updating `lastSeen` on every play, repeat or not, keeps the gap measured from the **most recent** play. Looking back over the last `K` plays each time would also work, but it takes **O(n × K)** instead of **O(n)**.
