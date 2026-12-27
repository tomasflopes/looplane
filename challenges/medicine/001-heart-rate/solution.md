# Count the readings outside the normal range

## The idea

Go through the readings and add 1 to a counter for every reading that is out of range. A reading is out of range when it is **below 60 or above 100**. Join the two tests with `||`, which means "or".

The range is inclusive, so 60 and 100 are both normal. That is why the tests are `< 60` and `> 100`, and not `<= 60` and `>= 100`.

## Tracing the example

For `72 58 100 101 60 45`:

| Reading | Below 60 or above 100? | Alarms |
| ------- | ---------------------- | ------ |
| 72      | no                     | 0      |
| 58      | yes                    | 1      |
| 100     | no                     | 1      |
| 101     | yes                    | 2      |
| 60      | no                     | 2      |
| 45      | yes                    | 3      |

The answer is `3`.

## The code

```java
Scanner in = new Scanner(System.in);
int alarms = 0;
while (in.hasNextInt()) {
  int bpm = in.nextInt();
  if (bpm < 60 || bpm > 100) {
    alarms++;
  }
}
System.out.println(alarms);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Each reading is checked once: **O(n)** time. There is no need to store the readings.
