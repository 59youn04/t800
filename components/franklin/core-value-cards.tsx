"use client";

import React from "react"

import { useRef } from "react";
import { cn } from "@/lib/utils";

interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const values: CoreValue[] = [
  {
    id: "temperance",
    title: "Temperance",
    description: "Eat not to dullness; drink not to elevation.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: "silence",
    title: "Silence",
    description: "Speak not but what may benefit others or yourself.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
  },
  {
    id: "order",
    title: "Order",
    description: "Let all your things have their places.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: "resolution",
    title: "Resolution",
    description: "Resolve to perform what you ought.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    id: "frugality",
    title: "Frugality",
    description: "Make no expense but to do good to others or yourself.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
        <path d="M12 18V6" />
      </svg>
    ),
  },
  {
    id: "industry",
    title: "Industry",
    description: "Lose no time; be always employed in something useful.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export function CoreValueCards() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="px-6">
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans mb-3">
        Core Virtues
      </h2>
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {values.map((value) => (
          <div
            key={value.id}
            className="flex-none w-40 snap-start glass-card rounded-lg p-4 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50 transition-all duration-200 active:scale-[0.97] cursor-pointer"
          >
            <div className="text-[hsl(211,100%,50%)] mb-3">{value.icon}</div>
            <h3 className="text-sm font-semibold text-foreground font-serif mb-1">
              {value.title}
            </h3>
            <p className="text-xs text-muted-foreground font-sans leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
