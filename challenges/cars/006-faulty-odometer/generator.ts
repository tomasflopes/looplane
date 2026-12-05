import type { DeterministicRng } from "@/lib/rng";

const DIGITS = "012356789";

export function generate(rng: DeterministicRng) {
  const readings = Array.from({ length: rng.nextInt(300, 400) }, () => {
    const length = rng.nextInt(10, 16);
    let reading = rng.pick([..."12356789"]);
    while (reading.length < length) reading += rng.pick([...DIGITS]);
    return reading;
  });
  return {
    value: readings,
    display: `${readings.length}\n${readings.join("\n")}`,
  };
}
