"use client";

const virtues = [
  {
    name: "Temperance",
    description: "Eat not to dullness; drink not to elevation.",
  },
  {
    name: "Silence",
    description:
      "Speak not but what may benefit others or yourself; avoid trifling conversation.",
  },
  {
    name: "Order",
    description:
      "Let all your things have their places; let each part of your business have its time.",
  },
  {
    name: "Resolution",
    description:
      "Resolve to perform what you ought; perform without fail what you resolve.",
  },
  {
    name: "Frugality",
    description:
      "Make no expense but to do good to others or yourself; waste nothing.",
  },
  {
    name: "Industry",
    description:
      "Lose no time; be always employed in something useful; cut off all unnecessary actions.",
  },
  {
    name: "Sincerity",
    description:
      "Use no hurtful deceit; think innocently and justly, and speak accordingly.",
  },
  {
    name: "Justice",
    description:
      "Wrong none by doing injuries, or omitting the benefits that are your duty.",
  },
  {
    name: "Moderation",
    description: "Avoid extremes; forbear resenting injuries.",
  },
  {
    name: "Cleanliness",
    description:
      "Tolerate no uncleanliness in body, clothes, or habitation.",
  },
  {
    name: "Tranquility",
    description:
      "Be not disturbed at trifles, or at accidents common or unavoidable.",
  },
  {
    name: "Chastity",
    description:
      "Rarely use venery but for health or offspring; never to dullness or weakness.",
  },
  {
    name: "Humility",
    description: "Imitate Jesus and Socrates.",
  },
];

export function ValuesView() {
  return (
    <div className="min-h-screen pb-20">
      <div className="px-6 pt-14 pb-2">
        <h1 className="text-3xl font-bold text-foreground font-serif text-balance leading-tight">
          13 Virtues
        </h1>
        <p className="mt-1 text-sm text-muted-foreground font-sans">
          {"Benjamin Franklin's moral perfection project."}
        </p>
      </div>

      <div className="px-6 pt-4">
        <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
          {virtues.map((virtue, index) => (
            <div
              key={virtue.name}
              className={cn(
                "px-4 py-4 transition-all duration-200 active:scale-[0.98]",
                index < virtues.length - 1 && "border-b border-border/40"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[hsl(211,100%,50%)]/10 text-[hsl(211,100%,50%)] text-xs font-bold font-sans">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground font-serif">
                    {virtue.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-sans mt-0.5 leading-relaxed">
                    {virtue.description}
                  </p>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-muted-foreground/40"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
