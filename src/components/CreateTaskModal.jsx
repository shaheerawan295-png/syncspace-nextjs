"use client";

import { useState } from "react";
import { createTask } from "@/actions/taskActions";

export default function CreateTaskModal({ workSpaceId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    formData.set("workSpaceId", workSpaceId);
    const result = await createTask(formData);
    setLoading(false);

    if (result?.error) {
      setError(result.error);
    } else {
      setIsOpen(false);
      event.currentTarget.reset();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-[#8cb800] px-4 py-2 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] focus:outline-none focus:ring-2 focus:ring-[#baff29]"
      >
        + Add task
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0914]/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#271b36] bg-[#150e1f] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
            <h3 className="mb-5 text-xl font-bold text-[#f7f5ff]">Create a task</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <p className="rounded-lg border border-[#754b86] bg-[#25152f] p-2 text-xs text-[#f3c4ff]">{error}</p>}

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Task title</label>
                <input
                  type="text"
                  name="title"
                  required
                  maxLength={160}
                  placeholder="e.g. Shape the launch brief"
                  className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] px-3 py-2 text-sm text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  maxLength={5000}
                  placeholder="Describe what needs to be done..."
                  className="w-full resize-none rounded-lg border border-[#271b36] bg-[#0e0914] px-3 py-2 text-sm text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Priority</label>
                <select
                  name="priority"
                  defaultValue="MEDIUM"
                  className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] px-3 py-2 text-sm text-[#f7f5ff] focus:border-[#baff29] focus:outline-none"
                >
                  <option value="LOW">Low priority</option>
                  <option value="MEDIUM">Medium priority</option>
                  <option value="HIGH">High priority</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-[#d9d2e7] transition hover:bg-[#21162b] hover:text-[#f7f5ff]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-[#8cb800] px-4 py-2 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Create task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
