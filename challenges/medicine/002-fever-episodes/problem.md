# Fever Episodes

A patient's temperature was measured every hour during a long hospital stay, in degrees Celsius with one decimal place. A reading of **38.0 °C or higher** is a fever reading.

Doctors do not care about single readings so much as **episodes**: a fever episode is a stretch of **consecutive** fever readings. It starts with the first fever reading after a normal one (or at the very start) and ends with the next normal reading.

Work out how many fever episodes there were, and how many readings the **longest** one lasted. Submit both numbers on one line, separated by one space.

The first line of your input is how many readings follow. The second line has the readings, in time order.

Example input:

```text
8
36.8 38.0 38.4 37.9 39.1 38.2 38.0 37.0
```

The first episode is `38.0 38.4` (2 readings), and the second is `39.1 38.2 38.0` (3 readings). The answer is `2 3`.
