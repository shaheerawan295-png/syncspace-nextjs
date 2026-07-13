import { redirect } from "next/navigation";
import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import WorkSpace from "@/models/WorkSpace";
import { getWorkspaceAccess } from "@/validations/workspaceAccess";
import InviteMemberForm from "@/components/InviteMemberForm";
import Sidebar from "@/components/Sidebar";
import CreateTaskModal from "@/components/CreateTaskModal";
import KanbanBoard from "@/components/KanbanBoard";
import ChatBox from "@/components/ChatBox";
import { getWorkspaceTasks } from "@/actions/taskActions";
import { getChatMessages } from "@/actions/chatActions";

function AccessState({ title, message }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0e0914] px-6 text-[#f7f5ff]">
      <div className="max-w-md rounded-xl border border-[#271b36] bg-[#150e1f] p-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#baff29]">SyncSpace</p>
        <h1 className="mt-3 text-3xl font-black">{title}</h1>
        <p className="mt-3 text-[#a99dba]">{message}</p>
      </div>
    </main>
  );
}

export default async function SpecificWorkspacePage({ params }) {
  const { slug } = await params;
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await dbConnect();
  const workspaceAccess = await getWorkspaceAccessBySlug(slug, session.user.id);
  if (!workspaceAccess) return <AccessState title="Workspace unavailable" message="It may not exist, or you may not have access to it." />;

  const { workspace, role, canWrite, canInvite } = workspaceAccess;
  const workspaceId = workspace._id.toString();
  const [tasks, messages] = await Promise.all([getWorkspaceTasks(workspaceId), getChatMessages(workspaceId)]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0e0914] text-[#f7f5ff] md:flex-row">
      <Sidebar session={session} />
      <main className="flex-1 p-6 sm:p-10">
        <header className="flex flex-col items-start justify-between gap-4 border-b border-[#271b36] pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="rounded border border-[#526b2d] bg-[#202b17] px-2 py-1 text-xs font-bold text-[#baff29]">{role} ACCESS</span>
            <h1 className="mt-3 text-4xl font-black tracking-tight">{workspace.name}</h1>
            <p className="mt-1 text-sm text-[#a99dba]">A focused space for the work your team is moving forward.</p>
          </div>
          {canWrite && <CreateTaskModal workSpaceId={workspaceId} />}
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-3">
          <div className="space-y-8 xl:col-span-2">
            <KanbanBoard initialTasks={tasks} workSpaceId={workspaceId} canWrite={canWrite} />
            <ChatBox initialMessages={messages} workSpaceId={workspaceId} currentUserId={session.user.id} canWrite={canWrite} />
          </div>
          {canInvite && <InviteMemberForm workSpaceId={workspaceId} />}
        </div>
      </main>
    </div>
  );
}

async function getWorkspaceAccessBySlug(slug, userId) {
  const workspace = await WorkSpace.findOne({ slug });
  if (!workspace) return null;
  return getWorkspaceAccess(workspace._id.toString(), userId);
}
