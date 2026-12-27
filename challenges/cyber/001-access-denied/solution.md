# Count the 401s and 403s

## The idea

Read the codes one by one and add 1 to a counter when the code is `401` or when it is `403`. Both codes mean the server refused the visitor, so they go into the same count.

Each side of `||` needs a complete comparison of its own: `code == 401 || code == 403`. Writing `code == 401 || 403` looks natural in English, but Java doesn't compile it, and some other languages treat it as always true.

## Tracing the example

For `200 401 404 403 200 500 401 302`:

| Code | 401 or 403? | Counter |
| ---- | ----------- | ------- |
| 200  | no          | 0       |
| 401  | yes         | 1       |
| 404  | no          | 1       |
| 403  | yes         | 2       |
| 200  | no          | 2       |
| 500  | no          | 2       |
| 401  | yes         | 3       |
| 302  | no          | 3       |

The answer is `3`.

## The code

```java
Scanner in = new Scanner(System.in);
int refused = 0;
while (in.hasNextInt()) {
  int code = in.nextInt();
  if (code == 401 || code == 403) {
    refused++;
  }
}
System.out.println(refused);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Every code is looked at once, so it takes **O(n)** time and needs no storage beyond the counter.
