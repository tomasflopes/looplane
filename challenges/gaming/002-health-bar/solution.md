# Follow the events and clamp the health

## The idea

This is a simulation: follow the events one by one and keep the health in a variable that starts at 100.

- For damage, subtract it. If the result is 0 or less, the player died, so add 1 to the death counter and reset the health to 100.
- For a heal, add it, but never go above 100. `Math.min(100, health + amount)` does that in one go.

Each line is a letter and a number, so read the letter as a `String` and the number as an `int` separately.

## Tracing the example

Example 2: `H 20`, `D 100`, `D 99`, `H 5`.

| Event   | Calculation                  | Health | Deaths |
| ------- | ---------------------------- | ------ | ------ |
| `H 20`  | min(100, 100 + 20)           | 100    | 0      |
| `D 100` | 100 - 100 = 0, dead, respawn | 100    | 1      |
| `D 99`  | 100 - 99                     | 1      | 1      |
| `H 5`   | 1 + 5                        | 6      | 1      |

The answer is 1 × 6 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
int health = 100, deaths = 0;
while (in.hasNext()) {
  String kind = in.next();
  int amount = in.nextInt();
  if (kind.equals("D")) {
    health -= amount;
    if (health <= 0) {
      deaths++;
      health = 100;
    }
  } else {
    health = Math.min(100, health + amount);
  }
}
System.out.println(deaths * health);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The death test is `<= 0`, not `< 0`: dropping to exactly 0 is still a death. A player who respawns is back at 100 straight away, so the final health never ends at 0 or below.

Every event is handled once: **O(n)** time.
