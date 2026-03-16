"use client";

import { use } from "react";
import { ScoreRing } from "@/components/ui/score-ring";
import { trpc } from "@/trpc/provider";

interface Issue {
  type: "critical" | "warning" | "good";
  title: string;
  description: string;
}

function getVerdict(score: number): string {
  if (score <= 30) return "excellent";
  if (score <= 50) return "decent";
  if (score <= 70) return "needs_work";
  return "needs_serious_help";
}

function parseFeedback(feedback: string): {
  feedback: string;
  issues: Issue[];
  suggestedFix: string;
} {
  try {
    const parsed = JSON.parse(feedback);
    return {
      feedback: parsed.feedback || feedback,
      issues: parsed.issues || [],
      suggestedFix: parsed.suggestedFix || "",
    };
  } catch {
    return {
      feedback,
      issues: [],
      suggestedFix: "",
    };
  }
}

export default function RoastPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <RoastContent id={id} />;
}

function RoastContent({ id }: { id: string }) {
  const { data: roast, isLoading } = trpc.roast.getById.useQuery({ id });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#0A0A0A]">
        <div className="max-w-[960px] mx-auto px-10 pt-10 flex items-center justify-center">
          <span className="font-mono text-[14px] text-[#6B7280]">
            loading...
          </span>
        </div>
      </main>
    );
  }

  if (!roast) {
    return (
      <main className="min-h-screen bg-[#0A0A0A]">
        <div className="max-w-[960px] mx-auto px-10 pt-10 flex items-center justify-center">
          <span className="font-mono text-[14px] text-[#EF4444]">
            roast not found
          </span>
        </div>
      </main>
    );
  }

  const parsed = parseFeedback(roast.feedback);
  const score = roast.score / 10;
  const verdict = getVerdict(roast.score);
  const lines = roast.code.split("\n").length;

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-[960px] mx-auto px-10 pt-10">
        <div className="flex items-start gap-12 mb-8">
          <ScoreRing score={score} />

          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
              <span className="font-mono text-[13px] font-medium text-[#EF4444]">
                verdict: {verdict}
              </span>
            </div>

            <h1 className="font-mono text-[20px] text-[#F2F3F0] leading-relaxed">
              &quot;{parsed.feedback}&quot;
            </h1>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[12px] text-[#6B7280]">
                lang: {roast.language}
              </span>
              <span className="font-mono text-[12px] text-[#6B7280]">·</span>
              <span className="font-mono text-[12px] text-[#6B7280]">
                {lines} lines
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2A2A2A] mb-8" />

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[14px] font-bold text-[#10B981]">
              //
            </span>
            <h2 className="font-mono text-[14px] font-bold text-[#F2F3F0]">
              your_submission
            </h2>
          </div>

          <div className="border border-[#2A2A2A] bg-[#111111]">
            <div className="flex min-h-[200px] max-h-[400px]">
              <div className="w-10 py-3 px-2.5 border-r border-[#2A2A2A] flex flex-col gap-1.5 overflow-auto">
                {roast.code.split("\n").map((_, i) => (
                  <span
                    key={i}
                    className="font-mono text-[12px] text-[#6B7280] text-right"
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <pre className="flex-1 p-4 font-mono text-[12px] text-[#F2F3F0] overflow-auto whitespace-pre">
                {roast.code}
              </pre>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="font-mono text-[14px] font-bold text-[#10B981]">
              //
            </span>
            <h2 className="font-mono text-[14px] font-bold text-[#F2F3F0]">
              detailed_analysis
            </h2>
          </div>

          {parsed.issues.length > 0 ? (
            <div className="grid grid-cols-2 gap-5">
              {parsed.issues.map((issue, index) => (
                <div key={index} className="border border-[#2A2A2A] p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        issue.type === "critical"
                          ? "bg-[#EF4444]"
                          : issue.type === "warning"
                            ? "bg-[#F59E0B]"
                            : "bg-[#10B981]"
                      }`}
                    />
                    <span
                      className={`font-mono text-[12px] font-medium ${
                        issue.type === "critical"
                          ? "text-[#EF4444]"
                          : issue.type === "warning"
                            ? "text-[#F59E0B]"
                            : "text-[#10B981]"
                      }`}
                    >
                      {issue.type}
                    </span>
                  </div>
                  <h3 className="font-mono text-[13px] font-medium text-[#F2F3F0] mb-2">
                    {issue.title}
                  </h3>
                  <p className="font-mono text-[12px] text-[#9CA3AF] leading-relaxed">
                    {issue.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-mono text-[12px] text-[#6B7280]">
              No detailed analysis available.
            </p>
          )}
        </div>

        {parsed.suggestedFix && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono text-[14px] font-bold text-[#10B981]">
                //
              </span>
              <h2 className="font-mono text-[14px] font-bold text-[#F2F3F0]">
                suggested_fix
              </h2>
            </div>

            <div className="border border-[#2A2A2A] bg-[#111111]">
              <div className="flex items-center h-10 px-4 border-b border-[#2A2A2A]">
                <span className="font-mono text-[12px] text-[#6B7280]">
                  {roast.language}
                </span>
              </div>
              <div className="flex min-h-[160px] max-h-[300px]">
                <div className="w-10 py-3 px-2.5 border-r border-[#2A2A2A] flex flex-col gap-1.5 overflow-auto">
                  {parsed.suggestedFix.split("\n").map((_, i) => (
                    <span
                      key={i}
                      className="font-mono text-[12px] text-[#6B7280] text-right"
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
                <pre className="flex-1 p-4 font-mono text-[12px] text-[#F2F3F0] overflow-auto whitespace-pre">
                  {parsed.suggestedFix}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
