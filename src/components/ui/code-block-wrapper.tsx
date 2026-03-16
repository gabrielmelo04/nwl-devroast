"use client";

import { useEffect, useState } from "react";
import { highlightCode } from "@/server/actions/highlight";

export function CodeBlockWrapper({
  code,
  lang,
}: {
  code: string;
  lang: string;
}) {
  const [html, setHtml] = useState<string | null>(null);

  useEffect(() => {
    highlightCode(code, lang).then(setHtml);
  }, [code, lang]);

  const lines = code.split("\n");

  return (
    <div className="w-full border border-[#404040] bg-[#171717] overflow-x-auto">
      <div className="flex items-center gap-3 h-10 px-4 border-b border-[#404040]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
      </div>
      <div className="flex">
        <div className="w-10 py-3 px-2.5 bg-[#171717] border-r border-[#404040] flex flex-col gap-1.5">
          {lines.map((_, i) => (
            <span
              key={i}
              className="font-mono text-[13px] text-[#6b7280] text-right"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div className="flex-1 p-3">
          {html ? (
            <div
              className="font-mono text-[13px] leading-relaxed overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <div className="font-mono text-[13px] text-[#6b7280]">
              Loading...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
