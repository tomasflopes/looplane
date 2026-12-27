export function normalizeAnswer(value: string) {
  return value.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
}
export function isStrictNumber(value: string, type: "integer" | "decimal") {
  return type === "integer"
    ? /^[+-]?\d+$/.test(value)
    : /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value);
}
export function validateAnswer(
  answer: string,
  expected: string,
  type?: "integer" | "decimal" | "text",
) {
  const normalizedAnswer = normalizeAnswer(answer),
    normalizedExpected = normalizeAnswer(expected);
  if (type === "integer" && !isStrictNumber(normalizedAnswer, "integer"))
    return false;
  if (type === "decimal" && !isStrictNumber(normalizedAnswer, "decimal"))
    return false;
  return normalizedAnswer === normalizedExpected;
}
export type NumericDirection = "high" | "low" | "equivalent" | null;
/**
 * Compare a submitted number against the expected one.
 *
 * "equivalent" means the two numbers are equal but their text differs (for
 * example "4.20" against "4.2"): the student is right about the value and
 * wrong about the format, which deserves its own message.
 */
export function numericDirection(
  answer: string,
  expected: string,
  type: "integer" | "decimal",
): NumericDirection {
  const a = normalizeAnswer(answer),
    e = normalizeAnswer(expected);
  if (!isStrictNumber(a, type) || !isStrictNumber(e, type)) return null;
  // Answers can go past 2^53, where Number would call close integers equal.
  const parse = (value: string) =>
    type === "integer" ? BigInt(value.replace(/^\+/, "")) : Number(value);
  const actual = parse(a),
    target = parse(e);
  if (actual === target) return "equivalent";
  return actual > target ? "high" : "low";
}

/** Attempts before a hint says too high, too low or which number is wrong. */
export const DETAILED_HINT_ATTEMPTS = 3;
/** Below this length, confirming the first character gives too much away. */
const MIN_LENGTH_FOR_FIRST_CHARACTER = 4;
const ORDINALS = ["first", "second", "third", "fourth", "fifth"];

function lengthHint(answer: string, expected: string) {
  const length = answer.length === expected.length;
  if (expected.length < MIN_LENGTH_FOR_FIRST_CHARACTER)
    return `The length is ${length ? "right" : "wrong"}.`;
  const first = answer[0] === expected[0];
  if (length === first)
    return `The length and the first character are ${length ? "right" : "wrong"}.`;
  return length
    ? "The length is right, but the first character is wrong."
    : "The first character is right, but the length is wrong.";
}

/** Which numbers are wrong, or null when the answers are not comparable. */
function wrongNumbersHint(answer: string[], expected: string[]) {
  if (
    expected.length < 2 ||
    expected.length > ORDINALS.length ||
    answer.length !== expected.length ||
    ![...answer, ...expected].every((part) => isStrictNumber(part, "decimal"))
  )
    return null;
  const wrong = ORDINALS.filter(
    (_, i) => i < expected.length && answer[i] !== expected[i],
  );
  if (wrong.length === expected.length)
    return wrong.length === 2
      ? "Both numbers are wrong."
      : "All the numbers are wrong.";
  const names = [wrong.slice(0, -1).join(", "), wrong[wrong.length - 1]]
    .filter(Boolean)
    .join(" and ");
  return `The ${names} ${wrong.length === 1 ? "number is" : "numbers are"} wrong, the ${
    expected.length - wrong.length === 1 ? "other is" : "others are"
  } right.`;
}

/** What to tell a student whose answer did not pass `validateAnswer`. */
export function wrongAnswerMessage(
  answer: string,
  expected: string,
  type: "integer" | "decimal" | "text",
  attempt: number,
) {
  const a = normalizeAnswer(answer),
    e = normalizeAnswer(expected);
  const answerParts = a.trim().split(/\s+/),
    expectedParts = e.trim().split(/\s+/);
  const direction = type === "text" ? null : numericDirection(a, e, type);
  if (
    direction === "equivalent" ||
    answerParts.join(" ") === expectedParts.join(" ")
  )
    return "Right answer, wrong format. Submit exactly what the program would print.";

  const detailed = attempt >= DETAILED_HINT_ATTEMPTS;
  const numbers = detailed && wrongNumbersHint(answerParts, expectedParts);
  if (numbers) return `Incorrect. ${numbers}`;
  const hint = `Incorrect. ${lengthHint(a, e)}`;
  return detailed && direction
    ? `${hint} Your answer is too ${direction}.`
    : hint;
}
