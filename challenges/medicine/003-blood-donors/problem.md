# Blood Donors

A patient needs a transfusion. The blood bank has a list of donors, and you must count how many of them can **safely** give blood to this patient.

A blood type has two parts: the **group** (`O`, `A`, `B` or `AB`) and the **Rh factor** (`+` or `-`). A donor is compatible only if **both** rules hold:

1. **Group.** An `O` donor can give to any group. An `A` donor can give to `A` and `AB`. A `B` donor can give to `B` and `AB`. An `AB` donor can only give to `AB`.
2. **Rh factor.** A `-` donor can give to anyone. A `+` donor can only give to a `+` patient.

The first line of your input is the patient's blood type. The second line is how many donors follow, and each line after that is one donor's blood type.

Example input:

```text
A+
5
O-
B+
A-
AB+
O+
```

`O-`, `A-` and `O+` can all give to an `A+` patient. `B+` has the wrong group, and `AB+` can only give to `AB`. The answer is `3`.
