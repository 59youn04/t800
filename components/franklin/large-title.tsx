"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface LargeTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function LargeTitle({ title, subtitle, className }: LargeTitleProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCollapsed(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Collapsed inline title bar */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 glass-heavy border-b border-border/50 transition-all duration-300",
          isCollapsed
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-center px-6 h-12">
          <h1 className="text-base font-semibold text-foreground font-sans">
            {title}
          </h1>
        </div>
      </div>

      {/* Large title */}
      <div ref={sentinelRef} className={cn("px-6 pt-14 pb-2", className)}>
        <h1 className="text-3xl font-bold text-foreground font-serif text-balance leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground font-sans">
            {subtitle}
          </p>
        )}
      </div>
    </>
  );
}
