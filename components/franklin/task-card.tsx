"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface Task {
  id: string;
  priority: "A" | "B" | "C";
  rank: number;
  title: string;
  completed: boolean;
}

interface TaskCardProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

function PriorityBadge({ priority }: { priority: "A" | "B" | "C" }) {
  const colors = {
    A: "bg-[hsl(211,100%,50%)] text-[hsl(0,0%,100%)]",
    B: "bg-foreground/10 text-foreground",
    C: "bg-muted text-muted-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold font-sans",
        colors[priority]
      )}
    >
      {priority}
    </span>
  );
}

function CheckCircle({
  checked,
  onToggle,
}: {
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
        checked
          ? "border-[hsl(211,100%,50%)] bg-[hsl(211,100%,50%)] scale-100"
          : "border-border hover:border-muted-foreground scale-100 hover:scale-105"
      )}
      aria-label={checked ? "Mark as incomplete" : "Mark as complete"}
    >
      {checked && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="animate-in zoom-in-50 duration-200"
        >
          <path
            d="M2.5 6L5 8.5L9.5 3.5"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

export function TaskCard({ tasks, onToggle }: TaskCardProps) {
  return (
    <div className="mx-6">
      <div className="glass-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-border/50">
        {tasks.map((task, index) => (
          <div
            key={task.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3.5 transition-all duration-200 active:scale-[0.98]",
              index < tasks.length - 1 && "border-b border-border/40"
            )}
          >
            <CheckCircle
              checked={task.completed}
              onToggle={() => onToggle(task.id)}
            />
            <PriorityBadge priority={task.priority} />
            <span className="text-xs text-muted-foreground font-sans font-medium">
              {task.priority}
              {task.rank}
            </span>
            <span
              className={cn(
                "flex-1 text-sm font-sans transition-all duration-200",
                task.completed
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              )}
            >
              {task.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
