"use client";

import { useState } from "react";
import { createWorkSpace } from "@/actions/workSpaceActions";

export default function CreateWorkspaceModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData) {
    setError("");
    setLoading(true);
    const result = await createWorkSpace(formData);
    setLoading(false);
    if (result?.error) {
      setError(result.error);
    } else {
      setIsOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-[#8cb800] px-4 py-2 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] focus:outline-none focus:ring-2 focus:ring-[#baff29]"
      >
        + Create workspace
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0914]/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#271b36] bg-[#150e1f] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
            <h2 className="mb-2 text-xl font-bold text-[#f7f5ff]">Create a workspace</h2>
            <p className="mb-5 text-sm text-[#a99dba]">Give your team a focused place to plan and ship.</p>

            {error && <p className="mb-4 rounded-lg border border-[#754b86] bg-[#25152f] p-2 text-xs text-[#f3c4ff]">{error}</p>}

            <form action={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Workspace name</label>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={80}
                  placeholder="e.g. Product studio"
                  className="mt-1.5 w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-sm text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none"
                />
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
                  {loading ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
