"use client";

export function MissionView() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-72 overflow-hidden">
        <img
          src="/images/mission-hero.jpg"
          alt="Serene landscape at dawn"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex items-end p-6">
          <div className="glass rounded-lg p-5 w-full border border-[rgba(255,255,255,0.3)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider font-sans mb-2 text-[hsl(0,0%,100%)]">
              My Mission Statement
            </h2>
            <p className="text-base font-serif leading-relaxed italic text-[hsl(0,0%,100%)]">
              {
                '"To live each day with purpose and integrity, continuously improving myself while contributing meaningfully to the lives of others."'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div className="px-6 pt-8">
        <h1 className="text-2xl font-bold text-foreground font-serif text-balance mb-1">
          Mission & Vision
        </h1>
        <p className="text-sm text-muted-foreground font-sans mb-6">
          Your guiding principles for a life well-lived.
        </p>

        {/* Long-term goals */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Long-Term Goals
          </h2>
          <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            {[
              {
                label: "Personal Growth",
                detail: "Read 24 books this year, practice mindfulness daily",
              },
              {
                label: "Career",
                detail: "Advance to senior position, mentor two colleagues",
              },
              {
                label: "Health",
                detail: "Maintain consistent exercise routine, improve sleep",
              },
              {
                label: "Relationships",
                detail: "Strengthen family bonds, nurture close friendships",
              },
            ].map((goal, index, arr) => (
              <div
                key={goal.label}
                className={cn(
                  "px-4 py-4 transition-all duration-200 active:scale-[0.98]",
                  index < arr.length - 1 && "border-b border-border/40"
                )}
              >
                <h3 className="text-sm font-semibold text-foreground font-sans">
                  {goal.label}
                </h3>
                <p className="text-xs text-muted-foreground font-sans mt-0.5 leading-relaxed">
                  {goal.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Compass */}
        <div className="mt-8 space-y-3">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
            Weekly Compass
          </h2>
          <div className="glass-card rounded-lg p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Roles", value: "4", sub: "Active roles" },
                { label: "Goals", value: "8", sub: "This week" },
                { label: "Reviewed", value: "3", sub: "Days ago" },
                { label: "Streak", value: "12", sub: "Day streak" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-2xl font-bold text-foreground font-sans">
                    {item.value}
                  </p>
                  <p className="text-xs text-muted-foreground font-sans">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Franklin's Quote */}
        <div className="mt-8 pb-4">
          <div className="glass-card rounded-lg p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            <p className="text-base text-foreground font-serif leading-relaxed italic">
              {
                '"I hope I shall possess firmness and virtue enough to maintain what I consider the most enviable of all titles, the character of an honest man."'
              }
            </p>
            <p className="mt-3 text-xs text-muted-foreground font-sans">
              {"-- Benjamin Franklin"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
