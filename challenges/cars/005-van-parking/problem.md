# Room for a Van

A parking garage is stored as a grid. Each **row** is a floor and each **column** is a space on that floor: `0` means the space is free and `1` means it is taken.

A van needs `K` **free spaces next to each other on the same floor**. Count every place the van could park, that is, every group of `K` consecutive free spaces in a row. Groups may overlap: four free spaces in a row give **three** places for a van that needs 2.

Vans cannot park across two floors, so only look along rows.

Your input starts with `K`, then a line with the number of floors and spaces per floor, then one line per floor.

Example input:

```text
2
3 5
0 0 0 1 0
1 0 1 0 0
1 1 1 1 1
```

Floor 1 has a run of 3 free spaces, which gives 2 places. Floor 2 has one run of 2 free spaces, which gives 1 place. Floor 3 is full. The answer is `3`.
