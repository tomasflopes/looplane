import type { DeterministicRng } from "@/lib/rng";

export function generate(rng: DeterministicRng) {
  // One team is a little stronger, so leads and runs build up.
  const homeShare = rng.nextInt(40, 60) / 100;
  const events = Array.from({ length: rng.nextInt(300, 500) }, () => {
    const team = rng.boolean(homeShare) ? "H" : "A";
    return `${team} ${rng.pick([1, 2, 2, 2, 2, 3, 3])}`;
  });
  return { value: events, display: `${events.length}\n${events.join("\n")}` };
}
