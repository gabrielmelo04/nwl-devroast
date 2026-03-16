const leaderboardData = [
  {
    rank: 1,
    score: 1.2,
    language: "javascript",
    lines: 3,
    code: [
      'eval(prompt("enter code"))',
      "document.write(response)",
      "// trust the user lol",
    ],
  },
  {
    rank: 2,
    score: 1.8,
    language: "typescript",
    lines: 3,
    code: [
      "if (x == true) { return true; }",
      "else if (x == false) { return false; }",
      "else { return !false; }",
    ],
  },
  {
    rank: 3,
    score: 2.1,
    language: "sql",
    lines: 2,
    code: ["SELECT * FROM users WHERE 1=1", "-- TODO: add authentication"],
  },
  {
    rank: 4,
    score: 2.5,
    language: "python",
    lines: 4,
    code: [
      "def hack():",
      "    os.system('rm -rf /')",
      "    return True",
      "# just kidding",
    ],
  },
  {
    rank: 5,
    score: 2.8,
    language: "rust",
    lines: 3,
    code: [
      "unsafe fn delete_system() {",
      '    std::fs::remove_dir_all(".").unwrap();',
      "}",
    ],
  },
];

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-[960px] mx-auto px-10 pt-12">
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[32px] font-bold text-[#10B981]">
              &gt;
            </span>
            <h1 className="font-mono text-[28px] font-bold text-[#F2F3F0]">
              shame_leaderboard
            </h1>
          </div>
          <p className="font-mono text-[14px] text-[#9CA3AF]">
            // the most roasted code on the internet
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#6B7280]">
              2,847 submissions
            </span>
            <span className="font-mono text-[12px] text-[#6B7280]">·</span>
            <span className="font-mono text-[12px] text-[#6B7280]">
              avg score: 4.2/10
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {leaderboardData.map((entry) => (
            <div
              key={entry.rank}
              className="border border-[#2A2A2A] bg-[#171717]"
            >
              <div className="flex items-center justify-between h-12 px-5 border-b border-[#2A2A2A]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[13px] text-[#6B7280]">
                      #
                    </span>
                    <span
                      className={`font-mono text-[13px] font-bold ${
                        entry.rank === 1 ? "text-[#F59E0B]" : "text-[#F2F3F0]"
                      }`}
                    >
                      {entry.rank}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[12px] text-[#6B7280]">
                      score:
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#EF4444]">
                      {entry.score}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-[#9CA3AF]">
                    {entry.language}
                  </span>
                  <span className="font-mono text-[12px] text-[#6B7280]">
                    {entry.lines} lines
                  </span>
                </div>
              </div>

              <div className="flex h-[120px]">
                <div className="w-10 py-3 px-2.5 bg-[#171717] border-r border-[#2A2A2A] flex flex-col gap-1.5">
                  {entry.code.map((_, i) => (
                    <span
                      key={i}
                      className="font-mono text-[12px] text-[#6B7280] text-right"
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
                <div className="flex-1 p-3.5 overflow-hidden">
                  <pre className="font-mono text-[12px] text-[#F2F3F0] leading-relaxed whitespace-pre-wrap">
                    {entry.code.join("\n")}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
