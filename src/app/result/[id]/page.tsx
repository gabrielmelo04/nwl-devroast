import { ScoreRing } from "@/components/ui/score-ring";

const mockData = {
  score: 3.5,
  verdict: "needs_serious_help",
  roastTitle:
    "this code looks like it was written during a power outage... in 2005.",
  language: "javascript",
  lines: 7,
  code: `function calculateTotal(items) {
  const subtotal = items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);
  
  return subtotal;
}`,
  issues: [
    {
      type: "critical" as const,
      title: "using var instead of const/let",
      description:
        "var is function-scoped and leads to hoisting bugs. use const by default, let when reassignment is needed.",
    },
    {
      type: "warning" as const,
      title: "imperative loop pattern",
      description:
        "for loops are verbose and error-prone. use .reduce() or .map() for cleaner, functional transformations.",
    },
    {
      type: "good" as const,
      title: "clear naming conventions",
      description:
        "calculateTotal and items are descriptive, self-documenting names that communicate intent without comments.",
    },
    {
      type: "good" as const,
      title: "single responsibility",
      description:
        "the function does one thing well — calculates a total. no side effects, no mixed concerns, no hidden complexity.",
    },
  ],
  suggestedFix: `function calculateTotal(items: number[]): number {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }
  
  return items.reduce((sum, price) => sum + price, 0);
}`,
};

export default function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-[960px] mx-auto px-10 pt-10">
        <div className="flex items-start gap-12 mb-8">
          <ScoreRing score={mockData.score} />

          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
              <span className="font-mono text-[13px] font-medium text-[#EF4444]">
                verdict: {mockData.verdict}
              </span>
            </div>

            <h1 className="font-mono text-[20px] text-[#F2F3F0] leading-relaxed">
              &quot;{mockData.roastTitle}&quot;
            </h1>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[12px] text-[#6B7280]">
                lang: {mockData.language}
              </span>
              <span className="font-mono text-[12px] text-[#6B7280]">·</span>
              <span className="font-mono text-[12px] text-[#6B7280]">
                {mockData.lines} lines
              </span>
            </div>

            <button className="w-fit px-4 py-2 border border-[#2A2A2A] hover:bg-[#2A2A2A] transition-colors">
              <span className="font-mono text-[12px] text-[#F2F3F0]">
                $ share_roast
              </span>
            </button>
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
            <div className="flex h-[200px]">
              <div className="w-10 py-3 px-2.5 border-r border-[#2A2A2A] flex flex-col gap-1.5">
                {mockData.code.split("\n").map((_, i) => (
                  <span
                    key={i}
                    className="font-mono text-[12px] text-[#6B7280] text-right"
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <pre className="flex-1 p-4 font-mono text-[12px] text-[#F2F3F0] overflow-auto whitespace-pre">
                {mockData.code}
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

          <div className="grid grid-cols-2 gap-5">
            {mockData.issues.map((issue, index) => (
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
        </div>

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
                JavaScript
              </span>
            </div>
            <div className="flex h-[160px]">
              <div className="w-10 py-3 px-2.5 border-r border-[#2A2A2A] flex flex-col gap-1.5">
                {mockData.suggestedFix.split("\n").map((_, i) => (
                  <span
                    key={i}
                    className="font-mono text-[12px] text-[#6B7280] text-right"
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <pre className="flex-1 p-4 font-mono text-[12px] text-[#F2F3F0] overflow-auto whitespace-pre">
                {mockData.suggestedFix}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
