import { codeToHtml } from "shiki";

export interface CodeBlockProps {
  code: string;
  lang?: string;
  filename?: string;
}

export async function CodeBlock({
  code,
  lang = "javascript",
  filename,
}: CodeBlockProps) {
  "use cache";

  const html = await codeToHtml(code, {
    lang,
    theme: "vesper",
  });

  const lines = code.split("\n");

  return (
    <div className="w-[560px] border border-[#404040] bg-[#171717] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 h-10 px-4 border-b border-[#404040]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
        <div className="flex-1" />
        {filename && (
          <span className="font-mono text-[12px] text-[#6b7280]">
            {filename}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex">
        {/* Line Numbers */}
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

        {/* Code */}
        <div className="flex-1 p-3">
          <div
            className="font-mono text-[13px] leading-relaxed overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
