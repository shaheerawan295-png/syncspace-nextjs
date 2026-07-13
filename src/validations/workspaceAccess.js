import { isValidObjectId } from "mongoose";
import Member from "@/models/Member";
import WorkSpace from "@/models/WorkSpace";

export async function getWorkspaceAccess(workSpaceId, userId) {
  if (!isValidObjectId(workSpaceId) || !isValidObjectId(userId)) return null;

  const workspace = await WorkSpace.findById(workSpaceId);
  if (!workspace) return null;

  if (workspace.createdBy.toString() === userId.toString()) {
    return { workspace, role: "OWNER", canWrite: true, canInvite: true };
  }

  const membership = await Member.findOne({ workSpaceId, userId });
  if (!membership) return null;

  return {
    workspace,
    role: membership.role,
    canWrite: membership.role !== "VIEWER",
    canInvite: membership.role === "ADMIN",
  };
}
