"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface TaskEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: { title: string; priority: "A" | "B" | "C" }) => void;
}

export function TaskEntryModal({ isOpen, onClose, onAdd }: TaskEntryModalProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"A" | "B" | "C">("A");

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({ title: title.trim(), priority });
    setTitle("");
    setPriority("A");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close modal"
      />

      {/* Modal */}
      <div className="absolute bottom-0 left-0 right-0 animate-in slide-in-from-bottom duration-300">
        <div className="bg-card rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 rounded-full bg-muted-foreground/20" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-6 pb-4">
            <button
              type="button"
              onClick={onClose}
              className="text-[hsl(211,100%,50%)] text-sm font-sans"
            >
              Cancel
            </button>
            <h2 className="text-base font-semibold text-foreground font-sans">
              New Task
            </h2>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!title.trim()}
              className={cn(
                "text-sm font-semibold font-sans transition-opacity",
                title.trim()
                  ? "text-[hsl(211,100%,50%)]"
                  : "text-muted-foreground/40"
              )}
            >
              Add
            </button>
          </div>

          {/* Input */}
          <div className="px-6 pb-4">
            <div className="bg-secondary rounded-lg px-4 py-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What do you need to accomplish?"
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground text-sm font-sans outline-none"
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>
          </div>

          {/* Priority Picker */}
          <div className="px-6 pb-6">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-sans mb-3">
              Priority
            </p>
            <div className="flex gap-2">
              {(["A", "B", "C"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={cn(
                    "flex-1 py-3 rounded-lg text-sm font-semibold font-sans transition-all duration-200",
                    priority === p
                      ? "bg-[hsl(211,100%,50%)] text-[hsl(0,0%,100%)] shadow-md shadow-[hsl(211,100%,50%)]/20"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {p === "A" && "A - Vital"}
                  {p === "B" && "B - Important"}
                  {p === "C" && "C - Optional"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
