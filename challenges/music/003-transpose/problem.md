# Transpose

Western music uses 12 notes, which repeat in a cycle:

```text
C  C#  D  D#  E  F  F#  G  G#  A  A#  B
```

Each step along this list is one **semitone**. After `B` the cycle starts again at `C`.

A singer wants a melody moved **up** by `K` semitones so it suits their voice. This is called **transposing**. Move every note `K` steps along the list, wrapping round after `B`.

Your input has three lines: `K` (from 1 to 11), the number of notes, and the notes of the melody separated by spaces. Submit the transposed melody on one line, with the notes separated by single spaces.

Example input:

```text
2
5
C E G A# B
```

Two steps up, `C` becomes `D`, `E` becomes `F#`, `G` becomes `A`, `A#` wraps round to `C`, and `B` wraps round to `C#`. The answer is `D F# A C C#`.
