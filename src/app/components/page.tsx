import Link from "next/link";
import { Suspense } from "react";
import {
  AnalysisCardDescription,
  AnalysisCardLabel,
  AnalysisCardRoot,
  AnalysisCardTitle,
} from "@/components/ui/analysis-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import {
  DiffLineCode,
  DiffLinePrefix,
  DiffLineRoot,
} from "@/components/ui/diff-line";
import {
  LeaderboardRowCode,
  LeaderboardRowLang,
  LeaderboardRowRank,
  LeaderboardRowRoot,
  LeaderboardRowScore,
} from "@/components/ui/leaderboard-row";
import {
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarLogoPrompt,
  NavbarLogoText,
  NavbarRoot,
} from "@/components/ui/navbar";
import { ScoreRing } from "@/components/ui/score-ring";
import { Toggle } from "@/components/ui/toggle-client";

const buttonVariantsList = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
] as const;
const buttonSizes = ["default", "sm", "lg", "icon"] as const;

const badgeVariants = ["critical", "warning", "good", "verdict"] as const;

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`;

async function CodeBlockSample() {
  return (
    <CodeBlock code={sampleCode} lang="javascript" filename="calculate.js" />
  );
}

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-page text-text-primary p-8">
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-2xl font-bold text-accent-green">
          //
        </span>
        <h1 className="font-mono text-2xl font-bold text-text-primary">
          component_library
        </h1>
      </div>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            typography
          </h2>
        </div>
        <div className="flex flex-col gap-5">
          <p className="font-mono text-[36px] font-bold text-text-primary">
            paste your code. get roasted.
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-accent-green">
              //
            </span>
            <span className="font-mono text-sm font-bold text-text-primary">
              detailed_analysis
            </span>
          </div>
          <p className="font-mono text-sm text-text-secondary">
            description text sample
          </p>
          <p className="font-mono text-xs text-text-tertiary">
            lang: javascript · 7 lines
          </p>
          <p className="font-mono text-[13px] text-[#FFC799]">
            function calculateTotal()
          </p>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            button
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <Button>$ roast_my_code</Button>
          <Button variant="outline" size="sm">
            $ share_roast
          </Button>
          <Button variant="ghost" size="sm">
            $ view_all &gt;&gt;
          </Button>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            toggle
          </h2>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <Toggle pressed />
            <span className="font-mono text-[12px] text-accent-green">
              roast mode
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Toggle pressed={false} />
            <span className="font-mono text-[12px] text-text-secondary">
              roast mode
            </span>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            badge
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <Badge variant="critical">critical</Badge>
          <Badge variant="warning">warning</Badge>
          <Badge variant="good">good</Badge>
          <Badge variant="verdict">needs_serious_help</Badge>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            analysis_card
          </h2>
        </div>
        <AnalysisCardRoot>
          <AnalysisCardLabel>
            <Badge variant="critical">critical</Badge>
          </AnalysisCardLabel>
          <AnalysisCardTitle>using var instead of const/let</AnalysisCardTitle>
          <AnalysisCardDescription>
            the var keyword is function-scoped rather than block-scoped, which
            can lead to unexpected behavior and bugs. modern javascript uses
            const for immutable bindings and let for mutable ones.
          </AnalysisCardDescription>
        </AnalysisCardRoot>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            code_block
          </h2>
        </div>
        <Suspense
          fallback={<div className="text-text-tertiary">Loading...</div>}
        >
          <CodeBlockSample />
        </Suspense>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            diff_line
          </h2>
        </div>
        <div className="w-[560px] rounded-none border border-[#404040]">
          <DiffLineRoot type="removed">
            <DiffLinePrefix type="removed">-</DiffLinePrefix>
            <DiffLineCode>var total = 0;</DiffLineCode>
          </DiffLineRoot>
          <DiffLineRoot type="added">
            <DiffLinePrefix type="added">+</DiffLinePrefix>
            <DiffLineCode>const total = 0;</DiffLineCode>
          </DiffLineRoot>
          <DiffLineRoot type="context">
            <DiffLinePrefix type="context"> </DiffLinePrefix>
            <DiffLineCode>
              for (let i = 0; i &lt; items.length; i++) {"{"}
            </DiffLineCode>
          </DiffLineRoot>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            leaderboard_row
          </h2>
        </div>
        <div className="w-[640px] rounded-none border border-[#404040]">
          <LeaderboardRowRoot>
            <LeaderboardRowRank>#1</LeaderboardRowRank>
            <LeaderboardRowScore>2.1</LeaderboardRowScore>
            <LeaderboardRowCode>
              function calculateTotal(items) {"{..."}
            </LeaderboardRowCode>
            <LeaderboardRowLang>javascript</LeaderboardRowLang>
          </LeaderboardRowRoot>
          <LeaderboardRowRoot>
            <LeaderboardRowRank>#2</LeaderboardRowRank>
            <LeaderboardRowScore>3.5</LeaderboardRowScore>
            <LeaderboardRowCode>
              const add = (a, b) =&gt; a + b;
            </LeaderboardRowCode>
            <LeaderboardRowLang>javascript</LeaderboardRowLang>
          </LeaderboardRowRoot>
          <LeaderboardRowRoot>
            <LeaderboardRowRank>#3</LeaderboardRowRank>
            <LeaderboardRowScore>5.8</LeaderboardRowScore>
            <LeaderboardRowCode>
              function hello() {"{"} return &apos;world&apos;; {"}"}
            </LeaderboardRowCode>
            <LeaderboardRowLang>javascript</LeaderboardRowLang>
          </LeaderboardRowRoot>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            navbar
          </h2>
        </div>
        <NavbarRoot variant="dark">
          <NavbarLogo>
            <Link href="/">
              <NavbarLogoPrompt>&gt;</NavbarLogoPrompt>
              <NavbarLogoText>devroast</NavbarLogoText>
            </Link>
          </NavbarLogo>
          <div style={{ flex: 1 }} />
          <NavbarLinks>
            <NavbarLink href="/leaderboard">leaderboard</NavbarLink>
            <NavbarLink href="/about">about</NavbarLink>
          </NavbarLinks>
        </NavbarRoot>
      </section>

      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-sm font-bold text-accent-green">
            //
          </span>
          <h2 className="font-mono text-sm font-bold text-text-primary">
            score_ring
          </h2>
        </div>
        <div className="flex gap-8">
          <ScoreRing score={3.5} />
          <ScoreRing score={7.2} />
          <ScoreRing score={10} />
        </div>
      </section>
    </div>
  );
}
