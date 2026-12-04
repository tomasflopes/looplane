import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  const count = rng.nextInt(300, 450);
  const times = Array.from({ length: count }, () => rng.nextInt(1, 2880)).sort(
    (a, b) => a - b,
  );
  const homeBias = rng.nextInt(48, 52) / 100;
  let margin = 0;
  const events = times.map((t) => {
    const quarter = Math.ceil(t / 720);
    const left = quarter * 720 - t;
    const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
    // The trailing team pushes harder, so the game swings back and forth.
    const pull = Math.max(-0.15, Math.min(0.15, -margin * 0.01));
    const team = rng.boolean(homeBias + pull) ? "H" : "A";
    const points = rng.pick([1, 2, 2, 2, 3, 3]);
    margin += team === "H" ? points : -points;
    return `${quarter} ${clock} ${team} ${points}`;
  });
  return { value: events, display: `${events.length}\n${events.join("\n")}` };
}
