"use client";
import type { ComponentProps } from "react";
import ReactMarkdown, { type ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";

import { CopyablePre, CopyButton, useCopy } from "@/components/copy-button";

function CodeBlock({
  node: _node,
  children,
  ...props
}: ComponentProps<"pre"> & ExtraProps) {
  const code = String(
    (children as { props?: { children?: unknown } })?.props?.children ?? "",
  ).replace(/\n$/, "");
  const copy = useCopy(code);
  return (
    <div className="markdown-code-group group">
      <CopyablePre {...props} copy={copy.copy} className="markdown-code">
        {children}
      </CopyablePre>
      <CopyButton value={code} shared={copy} />
    </div>
  );
}

export function Markdown({ children }: { children: string }) {
  return (
    <article className="prose prose-slate max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={(url) =>
          /^(https?:|mailto:|#|\/)/i.test(url) ? url : ""
        }
        components={{
          // Definitions open in a new tab so an answer being typed is not lost.
          a({ node: _node, ...props }) {
            const external = /^https?:/i.test(props.href ?? "");
            return (
              <a
                {...props}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              />
            );
          },
          pre: CodeBlock,
        }}
      >
        {children}
      </ReactMarkdown>
    </article>
  );
}
