export function solve(value: unknown) {
  const { length, lights } = value as { length: number; lights: number[][] };
  let time = 0;
  let at = 0;
  for (const [position, green, red, offset] of lights) {
    time += position - at;
    at = position;
    const phase = (time + offset) % (green + red);
    if (phase >= green) time += green + red - phase;
  }
  return String(time + length - at);
}
