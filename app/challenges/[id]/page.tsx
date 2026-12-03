import Link from "next/link";
import { notFound } from "next/navigation";

import { revealAction } from "@/app/actions";
import { CopyButton } from "@/components/copy-button";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { Markdown } from "@/components/markdown";
import { SubmissionForm } from "@/components/submission-form";
import { requireUser } from "@/lib/auth";
import { findChallenge } from "@/lib/challenges/loader";
import { currentVersion } from "@/lib/challenges/versions";
import { database } from "@/lib/container";
import {
  getChallengeStatus,
  isOpen,
  REVEAL_AFTER_ATTEMPTS,
} from "@/lib/progress";
import { challengeRng } from "@/lib/rng";

const difficultyStyles: Record<string, string> = {
  beginner: "bg-emerald-50 text-emerald-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-rose-50 text-rose-700",
};

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser(),
    id = (await params).id;
  const row = await database.challenges.findBySlug(id);
  const version = row && currentVersion(row.versions);
  if (!row || !version) notFound();
  const status = await getChallengeStatus(database, user.id, version.id);
  if (!isOpen(status))
    return (
      <section className="mx-auto max-w-xl py-16 text-center">
        <h1 className="text-3xl font-bold tracking-tight">{version.title}</h1>
        <div className="card mt-6 p-6 text-left">
          <p className="font-medium text-slate-800">
            {status.kind === "LOCKED_NOT_PUBLISHED"
              ? `This challenge opens on ${status.publishedAt.toLocaleString()}.`
              : "This challenge is locked."}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {status.kind === "LOCKED_NOT_PUBLISHED"
              ? "Come back then, or keep working through the challenges that are already open."
              : "Solve the previous challenge in this theme to unlock it."}
          </p>
          <Link
            className="btn-secondary mt-5"
            href={`/themes/${row.theme.slug}`}
          >
            Back to {row.theme.name}
          </Link>
        </div>
      </section>
    );

  const definition = await findChallenge(row.slug),
    input = definition.generate(
      challengeRng(user.id, row.slug, version.version),
    );
  const progress = await database.progress.find(user.id, version.id);

  return (
    <>
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/themes" className="hover:text-slate-800">
          Themes
        </Link>
        <span aria-hidden>/</span>
        <Link
          href={`/themes/${row.theme.slug}`}
          className="hover:text-slate-800"
        >
          {row.theme.name}
        </Link>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span
          className={`badge ${
            difficultyStyles[version.difficulty] ?? difficultyStyles.beginner
          }`}
        >
          {version.difficulty}
        </span>
        <span className="font-mono text-xs text-slate-400">
          {row.theme.name} · challenge{" "}
          {row.sequence.toString().padStart(2, "0")}
        </span>
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {version.title}
      </h1>
      <p className="mt-1.5 text-lg text-slate-600">{version.subtitle}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <section className="card min-w-0 p-6">
          <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
            The problem
          </h2>
          <Markdown>{definition.problem}</Markdown>
        </section>

        <div className="min-w-0 space-y-4 lg:sticky lg:top-20">
          <section className="card overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                Your input
              </h2>
              <CopyButton value={input.display} variant="light" />
            </div>
            <pre className="max-h-96 overflow-auto bg-slate-900 p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap text-slate-50 [overflow-wrap:anywhere]">
              {input.display}
            </pre>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
              <p className="text-xs text-slate-500">
                Output type:{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">
                  {definition.metadata.output.type}
                </code>
              </p>
              <a
                className="text-xs font-medium text-brand-700 hover:text-brand-900"
                href={`/api/challenges/${row.slug}/input`}
                target="_blank"
                rel="noreferrer"
              >
                Open as plain text
              </a>
            </div>
          </section>

          {status.kind === "SOLVED" ? (
            <section className="card border-emerald-200 bg-emerald-50/60 p-6">
              <p className="flex items-center gap-2 font-semibold text-emerald-800">
                <CheckIcon className="h-5 w-5" />
                Solved
              </p>
              <p className="mt-1 text-sm text-emerald-700">
                Finished on {status.solvedAt.toLocaleString()}
              </p>
              <div className="mt-5 border-t border-emerald-200 pt-5">
                <h2 className="text-lg font-bold">Solution</h2>
                <div className="mt-3">
                  <Markdown>{definition.solution}</Markdown>
                </div>
              </div>
            </section>
          ) : status.kind === "REVEALED" ? (
            <section className="card border-violet-200 bg-violet-50/60 p-6">
              <p className="font-semibold text-violet-800">
                Walkthrough revealed
              </p>
              <p className="mt-1 text-sm text-violet-700">
                You revealed it on {status.revealedAt.toLocaleString()}. This
                challenge no longer takes answers, and the next one in{" "}
                {row.theme.name} is unlocked. Try writing the program yourself
                from the walkthrough.
              </p>
              <div className="mt-5 border-t border-violet-200 pt-5">
                <h2 className="text-lg font-bold">Solution</h2>
                <div className="mt-3">
                  <Markdown>{definition.solution}</Markdown>
                </div>
              </div>
            </section>
          ) : (
            <section className="card p-6">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                Submit your answer
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Write only the output your program would print.
              </p>
              <div className="mt-4">
                <SubmissionForm
                  challengeId={row.slug}
                  challengeVersionId={version.id}
                  attempts={progress?.attempts ?? 0}
                />
              </div>
              <div className="mt-5 border-t border-slate-200 pt-4">
                {(progress?.attempts ?? 0) >= REVEAL_AFTER_ATTEMPTS ? (
                  <details>
                    <summary className="cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-900">
                      Stuck? Reveal the walkthrough
                    </summary>
                    <p className="mt-2 text-sm text-slate-600">
                      This ends the challenge without solving it: it will no
                      longer take answers, and your teacher will see that you
                      revealed it. The next challenge in {row.theme.name} will
                      unlock.
                    </p>
                    <form action={revealAction} className="mt-3">
                      <input
                        type="hidden"
                        name="challengeId"
                        value={row.slug}
                      />
                      <input
                        type="hidden"
                        name="challengeVersionId"
                        value={version.id}
                      />
                      <button className="btn-secondary">
                        Reveal the walkthrough and move on
                      </button>
                    </form>
                  </details>
                ) : (
                  <p className="text-xs text-slate-500">
                    Stuck? After {REVEAL_AFTER_ATTEMPTS} attempts you can reveal
                    the walkthrough and move on to the next challenge.
                  </p>
                )}
              </div>
            </section>
          )}

          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800"
            href={`/themes/${row.theme.slug}`}
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
            Back to {row.theme.name}
          </Link>
        </div>
      </div>
    </>
  );
}
