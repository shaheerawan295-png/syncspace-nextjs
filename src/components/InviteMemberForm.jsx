"use client";

import { useActionState, useEffect, useRef } from "react";
import { inviteMember } from "@/actions/workSpaceActions";

export default function InviteMemberForm({ workSpaceId }) {
  const formRef = useRef(null);
  const [state, formAction, isPending] = useActionState(inviteMember, null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state]);

  return (
    <section className="w-full rounded-xl border border-[#271b36] bg-[#150e1f] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
      <h3 className="mb-1 text-lg font-bold text-[#f7f5ff]">Invite a collaborator</h3>
      <p className="mb-4 text-xs text-[#a99dba]">Add a teammate to this dedicated workspace.</p>

      {state?.error && <p className="mb-4 rounded-lg border border-[#754b86] bg-[#25152f] p-2 text-xs text-[#f3c4ff]">{state.error}</p>}
      {state?.success && <p className="mb-4 rounded-lg border border-[#526b2d] bg-[#202b17] p-2 text-xs text-[#baff29]">Member invited successfully.</p>}

      <form ref={formRef} action={formAction} className="space-y-4">
        <input type="hidden" name="workSpaceId" value={workSpaceId} />
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Email address</label>
          <input
            type="email"
            name="email"
            required
            placeholder="collaborator@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-sm text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Workspace role</label>
          <select
            name="role"
            defaultValue="MEMBER"
            className="mt-1.5 w-full cursor-pointer rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-sm text-[#f7f5ff] focus:border-[#baff29] focus:outline-none"
          >
            <option value="MEMBER">Member — read &amp; write</option>
            <option value="ADMIN">Admin — invite &amp; write</option>
            <option value="VIEWER">Viewer — read only</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-[#8cb800] py-2.5 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Sending invitation..." : "Invite member"}
        </button>
      </form>
    </section>
  );
}
