"use client";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function SettingsView() {
  return (
    <div className="min-h-screen pb-20">
      <div className="px-6 pt-14 pb-2">
        <h1 className="text-3xl font-bold text-foreground font-serif text-balance leading-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground font-sans">
          Personalize your Franklin Planner.
        </p>
      </div>

      <div className="px-6 pt-6 space-y-6">
        {/* Profile */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans mb-3">
            Profile
          </h2>
          <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            <div className="flex items-center gap-4 px-4 py-4">
              <div className="w-14 h-14 rounded-full bg-[hsl(211,100%,50%)]/10 flex items-center justify-center">
                <span className="text-lg font-bold text-[hsl(211,100%,50%)] font-serif">
                  BF
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground font-sans">
                  Benjamin Franklin
                </h3>
                <p className="text-xs text-muted-foreground font-sans">
                  Polymath, Statesman, Philosopher
                </p>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-muted-foreground/40"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans mb-3">
            Preferences
          </h2>
          <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            {[
              { label: "Notifications", detail: "Daily reminders at 6 AM" },
              { label: "Focus Virtue", detail: "Rotate weekly" },
              { label: "Week Start", detail: "Monday" },
              { label: "Date Format", detail: "MM/DD/YYYY" },
            ].map((item, index, arr) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center justify-between px-4 py-3.5",
                  index < arr.length - 1 && "border-b border-border/40"
                )}
              >
                <span className="text-sm text-foreground font-sans">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground font-sans">
                    {item.detail}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-muted-foreground/40"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div>
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans mb-3">
            About
          </h2>
          <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
            <div className="px-4 py-3.5 border-b border-border/40">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground font-sans">
                  Version
                </span>
                <span className="text-sm text-muted-foreground font-sans">
                  1.0.0
                </span>
              </div>
            </div>
            <div className="px-4 py-3.5">
              <span className="text-sm text-[hsl(211,100%,50%)] font-sans">
                The Franklin Planner Philosophy
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
