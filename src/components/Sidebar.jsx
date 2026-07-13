import Link from "next/link";
import { getUserWorkspaces } from "@/actions/workSpaceActions";

export default async function Sidebar({ session }) {
  const workspaces = await getUserWorkspaces();

  return (
    <aside className="w-full border-b border-[#271b36] bg-[#150e1f] p-5 md:min-h-screen md:w-64 md:shrink-0 md:border-r md:border-b-0 md:p-6">
      <div>
        <h2 className="mb-8 text-xl font-black tracking-[0.18em] text-[#baff29]">
          <Link href="/workspace">SYNCSPACE</Link>
        </h2>

        <nav className="space-y-6">
          <Link
            href="/workspace"
            className="block rounded-lg border border-[#3a294b] bg-[#20152d] p-2.5 text-sm font-semibold text-[#f7f5ff] transition hover:border-[#8cb800] hover:text-[#baff29]"
          >
            My Dashboard
          </Link>

          <div>
            <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#a99dba]">
              Switch workspace
            </p>
            <div className="max-h-62.5 space-y-1 overflow-y-auto pr-1">
              {workspaces.map((workspace) => {
                if (!workspace?.slug) return null;
                return (
                  <Link
                    key={workspace._id}
                    href={`/workspace/${workspace.slug}`}
                    className="block truncate rounded-lg p-2 text-xs font-medium text-[#d9d2e7] transition hover:bg-[#21162b] hover:text-[#baff29]"
                  >
                    {workspace.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      <div className="mt-8 border-t border-[#271b36] pt-4 md:mt-0">
        <p className="text-xs text-[#a99dba]">Signed in as</p>
        <p className="truncate text-sm font-semibold text-[#f7f5ff]">
          {session?.user?.name || session?.user?.email}
        </p>
      </div>
    </aside>
  );
}
