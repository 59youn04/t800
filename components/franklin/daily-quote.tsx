"use client";

const quotes = [
  {
    text: "An investment in knowledge pays the best interest.",
    author: "Benjamin Franklin",
  },
  {
    text: "By failing to prepare, you are preparing to fail.",
    author: "Benjamin Franklin",
  },
  {
    text: "Well done is better than well said.",
    author: "Benjamin Franklin",
  },
  {
    text: "Energy and persistence conquer all things.",
    author: "Benjamin Franklin",
  },
  {
    text: "Tell me and I forget, teach me and I may remember, involve me and I learn.",
    author: "Benjamin Franklin",
  },
];

export function DailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      86400000
  );
  const quote = quotes[dayOfYear % quotes.length];

  return (
    <div className="mx-6">
      <div className="glass-card rounded-lg p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[hsl(211,100%,50%)] mb-3 opacity-60"
        >
          <path
            d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
            fill="currentColor"
          />
          <path
            d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
            fill="currentColor"
          />
        </svg>
        <p className="text-base text-foreground font-serif leading-relaxed italic">
          {`"${quote.text}"`}
        </p>
        <p className="mt-2 text-xs text-muted-foreground font-sans">
          {"-- "}
          {quote.author}
        </p>
      </div>
    </div>
  );
}
