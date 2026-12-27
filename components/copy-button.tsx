"use client";
import { type ComponentProps, useState } from "react";

import { CheckIcon, CopyIcon } from "@/components/icons";

export function useCopy(value: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

export function CopyButton({
  value,
  label = "Copy",
  variant = "dark",
  shared,
}: {
  value: string;
  label?: string;
  variant?: "dark" | "light";
  /** Copy state shared with a CopyablePre, so both show the same feedback. */
  shared?: ReturnType<typeof useCopy>;
}) {
  const own = useCopy(value);
  const { copied, copy } = shared ?? own;
  const tone =
    variant === "dark"
      ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700"
      : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900";
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:outline-none ${tone}`}
      onClick={copy}
    >
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <CopyIcon className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}

/** A `pre` that copies all of its text, and selects it, on a double click. */
export function CopyablePre({
  copy,
  ...props
}: ComponentProps<"pre"> & { copy: () => void }) {
  return (
    <pre
      title="Double click to copy"
      {...props}
      onDoubleClick={(event) => {
        window.getSelection()?.selectAllChildren(event.currentTarget);
        copy();
      }}
    />
  );
}
