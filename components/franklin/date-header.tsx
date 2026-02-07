"use client";

export function DateHeader() {
  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const monthDay = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  return (
    <div className="px-6 pb-1">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-sans">
        {dayName}
      </p>
      <p className="text-sm text-muted-foreground font-sans">{monthDay}</p>
    </div>
  );
}
