# Inventory Slots

A game's [backpack](https://en.wikipedia.org/wiki/Glossary_of_video_game_terms#Inventory) is made of **slots**. Each slot holds items of one type only, and up to a **stack size** of them. The stack size depends on the type: arrows might stack to 64 in one slot, but potions only to 8.

If you carry 20 arrows and arrows stack to 16, they need 2 slots (16 in the first and 4 in the second). In general, `count` items of a type with stack size `s` need [`ceil(count / s)`](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions) slots. That is `count / s` rounded **up**. Carrying none of a type uses no slots at all.

The game logs every change to the backpack. A line `+ t n` means the player picked up `n` items of type `t`. A line `- t n` means they dropped `n` items of type `t`. If the player tries to drop more than they have, they simply drop all of it. The backpack starts empty.

What is the largest number of slots in use at any moment (measured after each event), and how many slots are in use at the end?

## Input

The first line has the stack size of each item type. Types are numbered from 1. Each line after that is one event.

## Output

The peak number of slots multiplied by the final number of slots.

## Example 1

```text
16 64 8
+ 1 20
+ 2 64
+ 3 9
- 1 10
- 3 100
```

| Event     | Items of types 1, 2, 3 | Slots (types 1 + 2 + 3) | Total |
| --------- | ---------------------- | ----------------------- | ----- |
| `+ 1 20`  | 20, 0, 0               | 2 + 0 + 0               | 2     |
| `+ 2 64`  | 20, 64, 0              | 2 + 1 + 0               | 3     |
| `+ 3 9`   | 20, 64, 9              | 2 + 1 + 2               | 5     |
| `- 1 10`  | 10, 64, 9              | 1 + 1 + 2               | 4     |
| `- 3 100` | 10, 64, 0              | 1 + 1 + 0               | 2     |

The peak is 5 and the final number is 2. The answer is 5 × 2 = `10`.

## Example 2

```text
10
+ 1 5
+ 1 6
- 1 2
```

The player carries 5 items in 1 slot, then 11 items in 2 slots (the second holds just one), then 9 items in 1 slot. The peak is 2 and the end is 1. The answer is 2 × 1 = `2`.
