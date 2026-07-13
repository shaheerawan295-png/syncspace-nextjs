"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import Member from "@/models/Member";
import User from "@/models/User";
import WorkSpace from "@/models/WorkSpace";
import { inviteMemberSchema, workspaceSchema } from "@/validations/validations";
import { getWorkspaceAccess } from "@/validations/workspaceAccess";

function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/-+/g, "-");
}

function getString(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function createWorkSpace(formData) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return { error: "Please sign in before creating a workspace." };

    const validation = workspaceSchema.safeParse({ name: getString(formData, "name") });
    if (!validation.success) return { error: validation.error.issues[0].message };

    const { name } = validation.data;
    const slug = generateSlug(name);
    if (!slug) return { error: "Use at least one letter or number in the workspace name." };

    const existingWorkspace = await WorkSpace.findOne({ slug });
    if (existingWorkspace) return { error: "A workspace with this name or URL already exists." };

    const newWorkspace = await WorkSpace.create({ name, slug, createdBy: session.user.id });
    revalidatePath("/workspace");
    return {
      success: "Workspace created successfully.",
      workspace: JSON.parse(JSON.stringify(newWorkspace)),
    };
  } catch (error) {
    console.error("Error creating workspace", error);
    if (error?.code === 11000) return { error: "A workspace with this name or URL already exists." };
    return { error: "Something went wrong. Failed to create workspace." };
  }
}

export async function inviteMember(_previousState, formData) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return { error: "Please sign in before inviting members." };

    const validation = inviteMemberSchema.safeParse({
      email: getString(formData, "email").trim().toLowerCase(),
      role: getString(formData, "role").toUpperCase(),
      workSpaceId: getString(formData, "workSpaceId"),
    });
    if (!validation.success) return { error: validation.error.issues[0].message };

    const { email, role, workSpaceId } = validation.data;
    const access = await getWorkspaceAccess(workSpaceId, session.user.id);
    if (!access?.canInvite) return { error: "You don't have permission to invite members to this workspace." };

    const invitedUser = await User.findOne({ email });
    if (!invitedUser) return { error: "User with this email does not exist on SyncSpace." };

    const existingMember = await Member.findOne({ workSpaceId, userId: invitedUser._id });
    if (existingMember) return { error: "That user is already a member of this workspace." };

    await Member.create({
      workSpaceId,
      userId: invitedUser._id,
      role,
      invitedBy: session.user.id,
    });
    revalidatePath(`/workspace/${access.workspace.slug}`);
    revalidatePath("/workspace");
    return { success: true };
  } catch (error) {
    console.error("Invitation error", error);
    if (error?.code === 11000) return { error: "That user is already a member of this workspace." };
    return { error: "Something went wrong. Please try again." };
  }
}

export async function getUserWorkspaces() {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return [];

    const userId = session.user.id;
    const ownedWorkspaces = await WorkSpace.find({ createdBy: userId }).lean();
    const memberRecords = await Member.find({ userId }).populate({ path: "workSpaceId", model: WorkSpace });
    const joinedWorkspaces = memberRecords
      .map((record) => record.workSpaceId)
      .filter((workspace) => workspace !== null);

    const uniqueWorkspaces = Array.from(
      new Map([...ownedWorkspaces, ...joinedWorkspaces].map((workspace) => [workspace._id.toString(), workspace])).values()
    );

    return JSON.parse(JSON.stringify(uniqueWorkspaces));
  } catch (error) {
    console.error("Error fetching user workspaces", error);
    return [];
  }
}
