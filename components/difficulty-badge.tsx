import type { Difficulty } from "@/lib/domain/types";

const styles: Record<Difficulty, string> = {
  beginner: "bg-emerald-50 text-emerald-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-rose-50 text-rose-700",
};

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  return (
    <span
      className={`badge ${styles[difficulty as Difficulty] ?? styles.beginner}`}
    >
      {difficulty}
    </span>
  );
}
