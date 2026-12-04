# Transpose

Western music uses 12 notes that repeat in a circle:

```text
C  C#  D  D#  E  F  F#  G  G#  A  A#  B
```

After `B` the circle starts again at `C`. Each step is one **semitone**. A `#` (sharp) raises a note by one semitone, and a `b` (flat) lowers it by one. So the same note can have two names: `Db` is `C#`, `Eb` is `D#`, `Gb` is `F#`, `Ab` is `G#` and `Bb` is `A#`.

To **transpose** a melody, move every note by the same number of semitones `K`. A positive `K` moves up and a negative one moves down. `K` can be more than 12 in either direction, which goes round the circle more than once.

Your input starts with `K`, then the melody on one line, with notes written in sharps or flats. Submit the transposed melody on one line, written **only with sharps**, using the names in the circle above.

Example input:

```text
-3
C Eb F# Bb A
```

Moving each note 3 semitones down: `C` becomes `A`, `Eb` becomes `C`, `F#` becomes `D#`, `Bb` becomes `G` and `A` becomes `F#`. The answer is `A C D# G F#`.
