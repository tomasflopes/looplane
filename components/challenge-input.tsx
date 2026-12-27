"use client";
import { CopyablePre, CopyButton, useCopy } from "@/components/copy-button";

export function ChallengeInput({ value }: { value: string }) {
  const copy = useCopy(value);
  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
        <h2 className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
          Your input
        </h2>
        <CopyButton value={value} variant="light" shared={copy} />
      </div>
      <CopyablePre
        copy={copy.copy}
        className="max-h-96 overflow-auto bg-slate-900 p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap text-slate-50 [overflow-wrap:anywhere]"
      >
        {value}
      </CopyablePre>
    </>
  );
}
