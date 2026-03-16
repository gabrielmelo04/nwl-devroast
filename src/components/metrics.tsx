"use client";

import { useEffect, useState } from "react";
import { trpc } from "@/trpc/provider";

export function Metrics() {
  const { data: metrics, isLoading } = trpc.metrics.getGlobalMetrics.useQuery();
  const [displayTotal, setDisplayTotal] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (metrics) {
      const duration = 1000;
      const steps = 30;
      const stepDuration = duration / steps;

      let step = 0;
      const totalDiff = metrics.totalSubmissions - displayTotal;
      const scoreDiff = metrics.averageScore - displayScore;

      const interval = setInterval(() => {
        step++;
        setDisplayTotal(Math.round(displayTotal + (totalDiff * step) / steps));
        setDisplayScore(displayScore + (scoreDiff * step) / steps);

        if (step >= steps) {
          clearInterval(interval);
          setDisplayTotal(metrics.totalSubmissions);
          setDisplayScore(metrics.averageScore);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    }
  }, [metrics]);

  return (
    <>
      <span className="font-mono text-[12px] text-[#6B7280]">
        {displayTotal.toLocaleString()} codes roasted
      </span>
      <span className="font-mono text-[12px] text-[#6B7280]">·</span>
      <span className="font-mono text-[12px] text-[#6B7280]">
        avg score: {displayScore.toFixed(1)}/10
      </span>
    </>
  );
}
