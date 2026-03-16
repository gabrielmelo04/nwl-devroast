"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeEditorRoot as CodeEditor } from "@/components/ui/code-editor";
import {
  LeaderboardRowCode,
  LeaderboardRowLang,
  LeaderboardRowRank,
  LeaderboardRowRoot,
  LeaderboardRowScore,
} from "@/components/ui/leaderboard-row";
import { Toggle } from "@/components/ui/toggle-client";

const leaderboardData = [
  {
    rank: 1,
    score: 1.2,
    codePreview: [
      'eval(prompt("enter code"))',
      "document.write(response)",
      "// trust the user lol",
    ],
    language: "javascript",
  },
  {
    rank: 2,
    score: 1.8,
    codePreview: [
      "if (x == true) { return true; }",
      "else if (x == false) { return false; }",
      "else { return !false; }",
    ],
    language: "typescript",
  },
  {
    rank: 3,
    score: 2.1,
    codePreview: [
      "SELECT * FROM users WHERE 1=1",
      "-- TODO: add authentication",
    ],
    language: "sql",
  },
];

export default function Home() {
  const [code, setCode] = useState("");
  const [roastMode, setRoastMode] = useState(false);
  const [isOverLimit, setIsOverLimit] = useState(false);

  return (
    <main className="min-h-[calc(100vh-56px)] bg-page">
      <div className="max-w-[960px] mx-auto px-10 pt-20">
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[36px] font-bold text-accent-green">
              $
            </span>
            <h1 className="font-mono text-[36px] font-bold text-text-primary">
              paste your code. get roasted.
            </h1>
          </div>
          <p className="font-mono text-[14px] text-text-secondary">
            // drop your code below and we&apos;ll rate it — brutally honest or
            full roast mode
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <CodeEditor
            value={code}
            onCodeChange={setCode}
            minHeight={320}
            onExceedLimit={setIsOverLimit}
          />
        </div>

        <div className="flex justify-between items-center w-[780px] mx-auto mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-[10px]">
              <Toggle pressed={roastMode} onPressedChange={setRoastMode} />
              <span className="font-mono text-[13px] text-accent-green">
                roast mode
              </span>
            </div>
            <span className="font-mono text-[12px] text-text-tertiary">
              // maximum sarcasm enabled
            </span>
          </div>
          <Button disabled={!roastMode || isOverLimit || !code}>
            $ roast_my_code
          </Button>
        </div>

        <div className="flex justify-center gap-6 mb-16">
          <span className="font-mono text-[12px] text-text-tertiary">
            2,847 codes roasted
          </span>
          <span className="font-mono text-[12px] text-text-tertiary">·</span>
          <span className="font-mono text-[12px] text-text-tertiary">
            avg score: 4.2/10
          </span>
        </div>

        <div className="flex flex-col items-center gap-6 w-full mb-[60px]">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[14px] font-bold text-accent-green">
                //
              </span>
              <h2 className="font-mono text-[14px] font-bold text-text-primary">
                shame_leaderboard
              </h2>
            </div>
            <Button variant="outline" size="sm">
              $ view_all &gt;&gt;
            </Button>
          </div>

          <p className="font-mono text-[13px] text-text-tertiary w-full">
            // the worst code on the internet, ranked by shame
          </p>

          <div className="w-full border border-[#404040]">
            {/* Table Header */}
            <div className="flex items-center py-2.5 px-5 bg-[#171717] border-b border-[#404040]">
              <span className="w-[50px] font-mono text-[12px] font-medium text-text-tertiary">
                rank
              </span>
              <span className="w-[70px] font-mono text-[12px] font-medium text-text-tertiary">
                score
              </span>
              <span className="flex-1 font-mono text-[12px] font-medium text-text-tertiary">
                code
              </span>
              <span className="w-[100px] font-mono text-[12px] font-medium text-text-tertiary">
                lang
              </span>
            </div>
            {leaderboardData.map((item) => (
              <LeaderboardRowRoot key={item.rank}>
                <LeaderboardRowRank>#{item.rank}</LeaderboardRowRank>
                <LeaderboardRowScore>
                  {item.score.toFixed(1)}
                </LeaderboardRowScore>
                <LeaderboardRowCode>
                  {item.codePreview.join(" ")}
                </LeaderboardRowCode>
                <LeaderboardRowLang>{item.language}</LeaderboardRowLang>
              </LeaderboardRowRoot>
            ))}
          </div>

          <p className="font-mono text-[12px] text-text-tertiary">
            showing top 3 of 2,847 ·{" "}
            <a href="/leaderboard" className="hover:underline">
              view full leaderboard &gt;&gt;
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
