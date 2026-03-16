"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Leaderboard } from "@/components/leaderboard";
import { Metrics } from "@/components/metrics";
import { Button } from "@/components/ui/button";
import { CodeEditorRoot as CodeEditor } from "@/components/ui/code-editor";
import { Toggle } from "@/components/ui/toggle-client";
import { trpc } from "@/trpc/provider";

export default function Home() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [roastMode, setRoastMode] = useState(false);
  const [isOverLimit, setIsOverLimit] = useState(false);

  const createRoast = trpc.roast.create.useMutation({
    onSuccess: (data) => {
      router.push(`/roast/${data.id}`);
    },
    onError: (error) => {
      alert(`Erro: ${error.message}`);
    },
  });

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
            onLanguageChange={(lang) => setLanguage(lang || "javascript")}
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
          <Button
            disabled={
              !roastMode || isOverLimit || !code || createRoast.isPending
            }
            onClick={() =>
              createRoast.mutate({
                code,
                language,
                roastMode: roastMode ? "sarcastic" : "honest",
              })
            }
          >
            {createRoast.isPending ? "$ analisando..." : "$ roast_my_code"}
          </Button>
        </div>

        <div className="flex justify-center gap-6 mb-16">
          <Metrics />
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

          <Leaderboard />
        </div>
      </div>
    </main>
  );
}
