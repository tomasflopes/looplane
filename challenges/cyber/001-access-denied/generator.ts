import type { DeterministicRng } from "@/lib/rng";

const CODES = [
  200, 200, 200, 200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 500,
];

export function generate(rng: DeterministicRng) {
  const codes = Array.from({ length: rng.nextInt(600, 900) }, () =>
    rng.pick(CODES),
  );
  return { value: codes, display: `${codes.length}\n${codes.join(" ")}` };
}
