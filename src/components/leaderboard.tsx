"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CodeBlockWrapper } from "@/components/ui/code-block-wrapper";
import {
  LeaderboardRowCode,
  LeaderboardRowLang,
  LeaderboardRowRank,
  LeaderboardRowRoot,
  LeaderboardRowScore,
} from "@/components/ui/leaderboard-row";
import { trpc } from "@/trpc/provider";

function LeaderboardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="w-full border border-[#404040]">
      <div className="flex items-center py-2.5 px-5 bg-[#171717] border-b border-[#404040]">
        <span className="w-[50px] font-mono text-[12px] font-medium text-[#6B7280]">
          rank
        </span>
        <span className="w-[70px] font-mono text-[12px] font-medium text-[#6B7280]">
          score
        </span>
        <span className="flex-1 font-mono text-[12px] font-medium text-[#6B7280]">
          code
        </span>
        <span className="w-[100px] font-mono text-[12px] font-medium text-[#6B7280]">
          lang
        </span>
      </div>
      {Array.from({ length: count }).map((_, i) => (
        <LeaderboardRowRoot key={i}>
          <span className="w-[50px] font-mono text-[12px] text-[#6B7280]">
            <div className="h-4 w-6 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="w-[70px] font-mono text-[12px] font-bold text-[#EF4444]">
            <div className="h-4 w-8 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="flex-1 font-mono text-[12px] text-[#F2F3F0] truncate">
            <div className="h-4 w-32 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
          <span className="w-[100px] font-mono text-[12px] text-[#9CA3AF]">
            <div className="h-4 w-12 bg-[#2A2A2A] animate-pulse rounded" />
          </span>
        </LeaderboardRowRoot>
      ))}
    </div>
  );
}

function LeaderboardFooterSkeleton() {
  return (
    <div className="font-mono text-[12px] text-[#6B7280]">
      <div className="h-4 w-24 bg-[#2A2A2A] animate-pulse rounded inline-block" />{" "}
      ·{" "}
      <div className="h-4 w-20 bg-[#2A2A2A] animate-pulse rounded inline-block" />
    </div>
  );
}

function LeaderboardItem({
  item,
  index,
}: {
  item: { id: string; score: number; code: string; language: string };
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const lines = item.code.split("\n");
  const previewLines = lines.slice(0, 3);
  const hasMore = lines.length > 3;

  return (
    <LeaderboardRowRoot>
      <LeaderboardRowRank>#{index + 1}</LeaderboardRowRank>
      <LeaderboardRowScore>{item.score.toFixed(1)}</LeaderboardRowScore>
      <LeaderboardRowCode className="flex-1">
        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <div className="flex flex-col">
            <Collapsible.Trigger className="flex items-center gap-2 text-left hover:text-[#F2F3F0] transition-colors">
              <div className="font-mono text-[12px] text-[#F2F3F0] truncate max-w-[400px]">
                {previewLines.join(" ")}
              </div>
              {hasMore && (
                <span className="flex items-center gap-1 text-[10px] text-[#6B7280] shrink-0">
                  {open ? (
                    <>
                      <ChevronDown className="w-3 h-3" />
                      collapse
                    </>
                  ) : (
                    <>
                      <ChevronRight className="w-3 h-3" />+{lines.length - 3}{" "}
                      more
                    </>
                  )}
                </span>
              )}
            </Collapsible.Trigger>
            <Collapsible.Panel className="overflow-hidden data-[ending-style]:h-0 data-[starting-style]:h-0">
              <div className="mt-2">
                <CodeBlockWrapper code={item.code} lang={item.language} />
              </div>
            </Collapsible.Panel>
          </div>
        </Collapsible.Root>
      </LeaderboardRowCode>
      <LeaderboardRowLang>{item.language}</LeaderboardRowLang>
    </LeaderboardRowRoot>
  );
}

export function Leaderboard({ limit = 3 }: { limit?: number }) {
  const { data: submissions, isLoading: submissionsLoading } =
    trpc.leaderboard.getWorstSubmissions.useQuery(
      { limit },
      { staleTime: 1000 * 60 * 60 },
    );
  const { data: metrics, isLoading: metricsLoading } =
    trpc.metrics.getGlobalMetrics.useQuery(undefined, {
      staleTime: 1000 * 60 * 60,
    });

  const isLoading = submissionsLoading || metricsLoading;

  if (isLoading || !submissions || !metrics) {
    return (
      <>
        <LeaderboardSkeleton count={limit} />
        <LeaderboardFooterSkeleton />
      </>
    );
  }

  return (
    <>
      <div className="w-full border border-[#404040]">
        <div className="flex items-center py-2.5 px-5 bg-[#171717] border-b border-[#404040]">
          <span className="w-[50px] font-mono text-[12px] font-medium text-[#6B7280]">
            rank
          </span>
          <span className="w-[70px] font-mono text-[12px] font-medium text-[#6B7280]">
            score
          </span>
          <span className="flex-1 font-mono text-[12px] font-medium text-[#6B7280]">
            code
          </span>
          <span className="w-[100px] font-mono text-[12px] font-medium text-[#6B7280]">
            lang
          </span>
        </div>
        {submissions.map((item, index) => (
          <LeaderboardItem key={item.id} item={item} index={index} />
        ))}
      </div>
      <p className="font-mono text-[12px] text-[#6B7280]">
        showing top 3 of {metrics.totalSubmissions.toLocaleString()} ·{" "}
        <Link href="/leaderboard" className="hover:underline">
          view full leaderboard &gt;&gt;
        </Link>
      </p>
    </>
  );
}
