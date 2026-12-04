# Times as numbers, and a queue as an index

`HH:MM` is hard to subtract, but minutes since midnight are easy: `h * 60 + m`. Convert every time once.

The queue does not need a special data structure. Passengers board strictly in arrival order, so one index, `next`, marks the front of the queue: everyone before it has already left on a bus.

```java
static int minutes(String time) {
  String[] parts = time.split(":");
  return Integer.parseInt(parts[0]) * 60 + Integer.parseInt(parts[1]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int capacity = in.nextInt();
  int b = in.nextInt();
  int[] buses = new int[b];
  for (int i = 0; i < b; i++) buses[i] = minutes(in.next());
  int p = in.nextInt();
  int[] arrivals = new int[p];
  for (int i = 0; i < p; i++) arrivals[i] = minutes(in.next());

  int next = 0;
  long wait = 0;
  for (int bus : buses) {
    int seats = capacity;
    while (seats > 0 && next < p && arrivals[next] <= bus) {
      wait += bus - arrivals[next];
      next++;
      seats--;
    }
  }
  System.out.println(wait + " " + (p - next));
}
```

The `while` loop stops for three different reasons: the bus is full, everyone has left, or the next person has not arrived yet. Every passenger is handled once, so this is **O(buses + passengers)**.
