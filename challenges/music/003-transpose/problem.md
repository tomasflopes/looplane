# Transpose

Western music uses [12 notes](https://en.wikipedia.org/wiki/Chromatic_scale) that repeat in a circle:

```text
C  C#  D  D#  E  F  F#  G  G#  A  A#  B
```

After `B` the circle starts again at `C`. Each step along the circle is called a [**semitone**](https://en.wikipedia.org/wiki/Semitone).

A `#` ([sharp](https://en.wikipedia.org/wiki/Sharp_%28music%29)) after a letter raises the note by one semitone and a `b` ([flat](https://en.wikipedia.org/wiki/Flat_%28music%29)) lowers it by one. That means some notes have two names: `Db` is the same note as `C#`, `Eb` is `D#`, `Gb` is `F#`, `Ab` is `G#` and `Bb` is `A#`.

To [**transpose**](https://en.wikipedia.org/wiki/Transposition_%28music%29) a [melody](https://en.wikipedia.org/wiki/Melody), you move every note by the same number of semitones `K`. A positive `K` moves up the circle and a negative `K` moves down. `K` can be bigger than 12 in either direction, which simply goes round the circle more than once. Moving 14 semitones up lands on the same note as moving 2 up.

## Input

The first line is `K`. The second line is the melody, with the notes separated by spaces. Notes can be written with sharps or with flats.

## Output

The transposed melody on one line, using only the names in the circle above. So write `C#`, never `Db`.

## Example 1

```text
-3
C Eb F# Bb A
```

Moving each note 3 semitones down:

| Note | Same as | 3 down |
| ---- | ------- | ------ |
| C    | C       | A      |
| Eb   | D#      | C      |
| F#   | F#      | D#     |
| Bb   | A#      | G      |
| A    | A       | F#     |

Going down from `C` wraps round the end of the circle: `C`, `B`, `A#`, `A`. The answer is `A C D# G F#`.

## Example 2

```text
14
B E Ab
```

14 semitones up is a full circle plus 2. `B` goes up 2 to `C#`, `E` to `F#` and `Ab`, which is `G#`, to `A#`. The answer is `C# F# A#`.
