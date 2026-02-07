"use client";

import { useEffect, useState } from "react";

interface ProgressRingProps {
  completed: number;
  total: number;
}

export function ProgressRing({ completed, total }: ProgressRingProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  useEffect(() => {
    const timeout = setTimeout(() => setAnimatedProgress(percentage), 100);
    return () => clearTimeout(timeout);
  }, [percentage]);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedProgress / 100) * circumference;

  return (
    <div className="mx-6">
      <div className="glass-card rounded-lg p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
        <div className="flex items-center gap-5">
          <div className="relative">
            <svg width="88" height="88" viewBox="0 0 88 88">
              <circle
                cx="44"
                cy="44"
                r={radius}
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="6"
              />
              <circle
                cx="44"
                cy="44"
                r={radius}
                fill="none"
                stroke="hsl(211, 100%, 50%)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 44 44)"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-foreground font-sans">
                {completed}/{total}
              </span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground font-sans">
              {"Today's Progress"}
            </h3>
            <p className="text-xs text-muted-foreground font-sans mt-0.5">
              {completed === total && total > 0
                ? "All tasks completed. Well done."
                : `${total - completed} tasks remaining`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
