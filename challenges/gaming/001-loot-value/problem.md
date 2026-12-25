# Loot Value

After a long game session, a player wants to know how much their [loot](https://en.wikipedia.org/wiki/Loot_%28video_games%29) is worth. Every item that dropped is written as one letter, and each letter has a fixed value:

| Letter | `C`    | `U`      | `R`  | `E`  | `L`       |
| ------ | ------ | -------- | ---- | ---- | --------- |
| Rarity | common | uncommon | rare | epic | legendary |
| Value  | 1      | 5        | 20   | 100  | 500       |

What is the total value of all the items?

## Input

One line of letters, one per item.

## Output

The total value.

## Example

```text
CCURE
```

The values are 1 + 1 + 5 + 20 + 100 = 127. The answer is `127`.

Your real input has between 1000 and 1500 items, so you will want a program to read it.
