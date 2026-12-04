const seconds = (time: string) => {
  const [h, m, s] = time.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};

export function solve(value: unknown) {
  const { limit, window, lines } = value as {
    limit: number;
    window: number;
    lines: string[];
  };
  const events = lines.map((line) => {
    const [time, user, result] = line.split(" ");
    return { t: seconds(time), user: Number(user), fail: result === "FAIL" };
  });
  const maxUser = Math.max(...events.map((e) => e.user));
  let flagged = 0;
  let first = Infinity;
  for (let user = 1; user <= maxUser; user++) {
    const fails = events
      .filter((e) => e.user === user && e.fail)
      .map((e) => e.t);
    for (let i = limit - 1; i < fails.length; i++)
      if (fails[i] - fails[i - limit + 1] < window) {
        flagged++;
        first = Math.min(first, fails[i]);
        break;
      }
  }
  if (!flagged) return "0 --:--:--";
  const clock = [
    Math.floor(first / 3600),
    Math.floor((first % 3600) / 60),
    first % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return `${flagged} ${clock}`;
}
