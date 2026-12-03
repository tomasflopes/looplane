import type { DeterministicRng } from "@/lib/rng";

const TYPES = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

export function generate(rng: DeterministicRng) {
  const patient = rng.pick(TYPES);
  const count = rng.nextInt(500, 800);
  const donors = Array.from({ length: count }, () => rng.pick(TYPES));
  return {
    value: { patient, donors },
    display: `${patient}\n${donors.length}\n${donors.join("\n")}`,
  };
}
