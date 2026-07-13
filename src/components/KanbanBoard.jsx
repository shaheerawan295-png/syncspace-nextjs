"use client";

import { useState } from "react";
import { updateTaskStatus } from "@/actions/taskActions";

const columns = [
  { id: "TODO", title: "To do", bg: "bg-[#150e1f]", border: "border-[#271b36]" },
  { id: "IN_PROGRESS", title: "In progress", bg: "bg-[#1b1128]", border: "border-[#40304f]" },
  { id: "DONE", title: "Completed", bg: "bg-[#17200f]", border: "border-[#4b6130]" },
];

export default function KanbanBoard({ initialTasks, workSpaceId, canWrite }) {
  const [tasks, setTasks] = useState(Array.isArray(initialTasks) ? initialTasks : []);
  const [error, setError] = useState("");

  function handleDragStart(event, taskId) {
    event.dataTransfer.setData("taskId", taskId);
    event.dataTransfer.effectAllowed = "move";
  }

  async function handleDrop(event, targetStatus) {
    event.preventDefault();
    if (!canWrite) return;

    const taskId = event.dataTransfer.getData("taskId");
    const task = tasks.find((item) => item._id === taskId);
    if (!task || task.status === targetStatus) return;

    setError("");
    const previousTasks = tasks;
    setTasks(tasks.map((item) => (item._id === taskId ? { ...item, status: targetStatus } : item)));

    const result = await updateTaskStatus(taskId, targetStatus, workSpaceId);
    if (result?.error) {
      setTasks(previousTasks);
      setError(result.error);
    }
  }

  function getPriorityBadge(priority) {
    switch (priority) {
      case "HIGH":
        return "border-[#754b86] bg-[#35203f] text-[#f3c4ff]";
      case "MEDIUM":
        return "border-[#514271] bg-[#25203d] text-[#d9d2ff]";
      default:
        return "border-[#526b2d] bg-[#202b17] text-[#baff29]";
    }
  }

  return (
    <section>
      {error && (
        <p className="mb-4 rounded-lg border border-[#754b86] bg-[#25152f] p-3 text-xs text-[#f3c4ff]">{error}</p>
      )}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);
          return (
            <div
              key={column.id}
              onDragOver={canWrite ? (event) => event.preventDefault() : undefined}
              onDrop={(event) => handleDrop(event, column.id)}
              className={`flex min-h-125 flex-col rounded-xl border p-4 ${column.bg} ${column.border}`}
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#271b36] pb-3">
                <h4 className="text-sm font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">{column.title}</h4>
                <span className="rounded bg-[#21162b] px-2 py-0.5 text-xs font-bold text-[#baff29]">{columnTasks.length}</span>
              </div>

              <div className="max-h-150 flex-1 space-y-3 overflow-y-auto pr-1">
                {columnTasks.length === 0 ? (
                  <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-[#40304f]">
                    <p className="text-xs text-[#a99dba]">{canWrite ? "Drop tasks here" : "No tasks yet"}</p>
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <article
                      key={task._id}
                      draggable={canWrite}
                      onDragStart={canWrite ? (event) => handleDragStart(event, task._id) : undefined}
                      className={`rounded-lg border border-[#271b36] bg-[#0e0914] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition hover:border-[#8cb800] ${canWrite ? "cursor-grab active:cursor-grabbing" : ""}`}
                    >
                      <h5 className="wrap-break-word text-sm font-semibold text-[#f7f5ff]">{task.title}</h5>
                      {task.description && <p className="mt-2 line-clamp-2 wrap-break-word text-xs text-[#a99dba]">{task.description}</p>}
                      <div className="mt-4 flex items-center justify-between border-t border-[#21162b] pt-2">
                        <span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${getPriorityBadge(task.priority)}`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] text-[#a99dba]">{new Date(task.createdAt).toLocaleDateString()}</span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
