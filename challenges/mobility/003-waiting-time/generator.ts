import type { DeterministicRng } from "@/lib/rng";

const clock = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function generate(rng: DeterministicRng) {
  const capacity = rng.nextInt(6, 12);
  const buses: number[] = [];
  let t = 360;
  for (let i = rng.nextInt(60, 90); i > 0; i--) {
    t += rng.nextInt(5, 15);
    buses.push(t);
  }
  const passengers = Array.from({ length: rng.nextInt(500, 800) }, () =>
    rng.nextInt(350, t + 30),
  ).sort((a, b) => a - b);
  return {
    value: {
      capacity,
      buses: buses.map(clock),
      passengers: passengers.map(clock),
    },
    display: `${capacity}\n${buses.length}\n${buses.map(clock).join(" ")}\n${passengers.length}\n${passengers.map(clock).join(" ")}`,
  };
}
