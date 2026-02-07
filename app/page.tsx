"use client";

import { useState, useCallback } from "react";
import { LargeTitle } from "@/components/franklin/large-title";
import { DateHeader } from "@/components/franklin/date-header";
import { TaskCard, type Task } from "@/components/franklin/task-card";
import { CoreValueCards } from "@/components/franklin/core-value-cards";
import { DailyQuote } from "@/components/franklin/daily-quote";
import { ProgressRing } from "@/components/franklin/progress-ring";
import { TabBar } from "@/components/franklin/tab-bar";
import { TaskEntryModal } from "@/components/franklin/task-entry-modal";
import { MissionView } from "@/components/franklin/mission-view";
import { ValuesView } from "@/components/franklin/values-view";
import { SettingsView } from "@/components/franklin/settings-view";

const initialTasks: Task[] = [
  {
    id: "1",
    priority: "A",
    rank: 1,
    title: "Review quarterly goals and update mission statement",
    completed: false,
  },
  {
    id: "2",
    priority: "A",
    rank: 2,
    title: "Complete morning reflection journal",
    completed: true,
  },
  {
    id: "3",
    priority: "A",
    rank: 3,
    title: "Prepare weekly planning session materials",
    completed: false,
  },
  {
    id: "4",
    priority: "B",
    rank: 1,
    title: "Read 30 pages of current book",
    completed: false,
  },
  {
    id: "5",
    priority: "B",
    rank: 2,
    title: "Exercise for 30 minutes",
    completed: true,
  },
  {
    id: "6",
    priority: "C",
    rank: 1,
    title: "Organize desk and workspace",
    completed: false,
  },
];

type TabId = "home" | "mission" | "add" | "values" | "settings";

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggle = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const handleAddTask = useCallback(
    (newTask: { title: string; priority: "A" | "B" | "C" }) => {
      const samePriorityTasks = tasks.filter(
        (t) => t.priority === newTask.priority
      );
      const newRank = samePriorityTasks.length + 1;

      setTasks((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          priority: newTask.priority,
          rank: newRank,
          title: newTask.title,
          completed: false,
        },
      ]);
    },
    [tasks]
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const priorityATasks = tasks.filter((t) => t.priority === "A");

  return (
    <main className="min-h-screen bg-background">
      {/* Tab Content */}
      {activeTab === "home" && (
        <div className="pb-20 animate-in fade-in duration-300">
          <DateHeader />
          <LargeTitle title="Today's Focus" subtitle="Plan your day with intention." />

          <div className="space-y-6 pt-2">
            {/* Progress Ring */}
            <ProgressRing completed={completedCount} total={tasks.length} />

            {/* Priority A Tasks */}
            <div>
              <div className="px-6 mb-2">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
                  Priority Tasks
                </h2>
              </div>
              <TaskCard tasks={priorityATasks} onToggle={handleToggle} />
            </div>

            {/* All Tasks */}
            <div>
              <div className="px-6 mb-2">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">
                  All Tasks
                </h2>
              </div>
              <TaskCard tasks={tasks} onToggle={handleToggle} />
            </div>

            {/* Daily Quote */}
            <DailyQuote />

            {/* Core Values */}
            <CoreValueCards />
          </div>
        </div>
      )}

      {activeTab === "mission" && (
        <div className="animate-in fade-in duration-300">
          <MissionView />
        </div>
      )}

      {activeTab === "values" && (
        <div className="animate-in fade-in duration-300">
          <ValuesView />
        </div>
      )}

      {activeTab === "settings" && (
        <div className="animate-in fade-in duration-300">
          <SettingsView />
        </div>
      )}

      {/* Tab Bar */}
      <TabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddTask={() => setIsModalOpen(true)}
      />

      {/* Task Entry Modal */}
      <TaskEntryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTask}
      />
    </main>
  );
}
