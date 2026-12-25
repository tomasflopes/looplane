# Health Bar

In an action game, the player's [health](https://en.wikipedia.org/wiki/Health_%28game_terminology%29) is a number from 0 to 100. A match starts with full health, 100. Then a list of events happens, one after another:

- `D x`: the player takes `x` points of **damage**. Health goes down by `x`.
- `H x`: the player is **healed** by `x` points. Health goes up by `x`, but never above 100.

If damage brings health down to 0 or below, the player **dies**. The player then [respawns](https://en.wikipedia.org/wiki/Glossary_of_video_game_terms#Spawn) straight away with full health, 100, and the match goes on with the next event.

How many times did the player die, and what is their health after the last event?

## Input

The first line says how many events there are. Each line after that is one event.

## Output

Two numbers separated by a space: the number of deaths, then the final health.

## Example 1

```text
7
D 30
D 50
H 10
D 40
D 80
H 50
D 10
```

| Event  | Health after | Note                                                           |
| ------ | ------------ | -------------------------------------------------------------- |
| `D 30` | 70           |                                                                |
| `D 50` | 20           |                                                                |
| `H 10` | 30           |                                                                |
| `D 40` | 100          | health would be -10, so the player dies and respawns (death 1) |
| `D 80` | 20           |                                                                |
| `H 50` | 70           |                                                                |
| `D 10` | 60           |                                                                |

The answer is `1 60`.

## Example 2

```text
4
H 20
D 100
D 99
H 5
```

The player is already at full health, so the heal changes nothing. Taking exactly 100 damage brings health to 0, which counts as dying, and they respawn at 100. Then 99 damage leaves 1 and the heal makes 6. The answer is `1 6`.
