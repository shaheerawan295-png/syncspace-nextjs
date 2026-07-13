import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import CreateWorkspaceModal from "@/components/CreateWorkspaceModal";
import Sidebar from "@/components/Sidebar";
import { getUserWorkspaces } from "@/actions/workSpaceActions";

export default async function WorkspaceDashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const workspaces = await getUserWorkspaces();

  return (
    <div className="flex min-h-screen flex-col bg-[#0e0914] text-[#f7f5ff] md:flex-row">
      <Sidebar session={session} />
      <main className="flex-1 p-6 sm:p-10">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#baff29]">Command center</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight">Welcome back, {session.user.name || "there"}.</h1>
            <p className="mt-2 text-[#a99dba]">Choose a workspace, or start a new one for your next push.</p>
          </div>
          <CreateWorkspaceModal />
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {workspaces.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed border-[#514271] bg-[#150e1f] p-10 text-center">
              <p className="text-[#d9d2e7]">No workspaces yet. Create your first one to get started.</p>
            </div>
          ) : (
            workspaces.map((workspace) => {
              const isOwner = String(workspace.createdBy) === session.user.id;
              return (
                <Link
                  key={workspace._id}
                  href={`/workspace/${workspace.slug}`}
                  className="flex min-h- flex-col justify-between rounded-xl border border-[#271b36] bg-[#150e1f] p-6 transition hover:-translate-y-0.5 hover:border-[#8cb800]"
                >
                  <div>
                    <h2 className="text-lg font-bold text-[#f7f5ff]">{workspace.name}</h2>
                    <p className="mt-1 text-xs text-[#a99dba]">/workspace/{workspace.slug}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="rounded border border-[#526b2d] bg-[#202b17] px-2 py-1 text-xs font-bold text-[#baff29]">{isOwner ? "Owner" : "Member"}</span>
                    <span className="text-[10px] text-[#a99dba]">{new Date(workspace.createdAt).toLocaleDateString()}</span>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
