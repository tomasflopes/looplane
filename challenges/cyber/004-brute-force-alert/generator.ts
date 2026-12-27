import type { DeterministicRng } from "@/lib/rng";

const clock = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

export function generate(rng: DeterministicRng) {
  const limit = rng.nextInt(4, 6);
  const window = rng.pick([60, 90, 120]);
  const users = rng.nextInt(20, 40);
  const start = 8 * 3600;
  const events: [number, number, string][] = [];
  for (let i = rng.nextInt(500, 700); i > 0; i--)
    events.push([
      start + rng.nextInt(0, 3 * 3600),
      rng.nextInt(1, users),
      rng.boolean(0.15) ? "FAIL" : "OK",
    ]);
  for (let b = rng.nextInt(15, 25); b > 0; b--) {
    const user = rng.nextInt(1, users);
    let t = start + rng.nextInt(0, 3 * 3600);
    // The last burst is long and fast, so somebody is always flagged.
    for (let i = b === 1 ? 7 : rng.nextInt(2, 7); i > 0; i--) {
      events.push([t, user, "FAIL"]);
      t += rng.nextInt(4, b === 1 ? 9 : 30);
    }
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const lines = events.map(([t, u, r]) => `${clock(t)} ${u} ${r}`);
  return {
    value: { limit, window, lines },
    display: `${limit} ${window}\n${lines.join("\n")}`,
  };
}
