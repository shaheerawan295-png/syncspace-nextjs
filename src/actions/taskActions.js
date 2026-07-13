"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import Task from "@/models/Task";
import { objectIdSchema, taskSchema, taskStatusSchema, workspaceIdSchema } from "@/validations/validations";
import { getWorkspaceAccess } from "@/validations/workspaceAccess";

export async function checkWorkspaceAccess(workSpaceId, userId) {
  return Boolean(await getWorkspaceAccess(workSpaceId, userId));
}

export async function createTask(formData) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return { error: "Please sign in before creating a task." };

    const validation = taskSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || undefined,
      priority: formData.get("priority") || "MEDIUM",
      workSpaceId: formData.get("workSpaceId"),
    });
    if (!validation.success) return { error: validation.error.issues[0].message };

    const { title, description, priority, workSpaceId } = validation.data;
    const access = await getWorkspaceAccess(workSpaceId, session.user.id);
    if (!access?.canWrite) return { error: "You do not have permission to create tasks in this workspace." };

    await Task.create({ title, description, priority, workSpaceId, createdBy: session.user.id });
    revalidatePath(`/workspace/${access.workspace.slug}`);
    return { success: "Task created successfully." };
  } catch (error) {
    console.error("Create task error", error);
    return { error: "Failed to create task." };
  }
}

export async function getWorkspaceTasks(workSpaceId) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return [];

    const validation = workspaceIdSchema.safeParse(workSpaceId);
    if (!validation.success || !(await checkWorkspaceAccess(validation.data, session.user.id))) return [];

    const tasks = await Task.find({ workSpaceId: validation.data }).sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(tasks));
  } catch (error) {
    console.error("Get tasks error", error);
    return [];
  }
}

export async function updateTaskStatus(taskId, newStatus, workSpaceId) {
  try {
    await dbConnect();
    const session = await auth();
    if (!session?.user?.id) return { error: "Unauthorized." };

    const workspaceValidation = workspaceIdSchema.safeParse(workSpaceId);
    const taskValidation = objectIdSchema.safeParse(taskId);
    const statusValidation = taskStatusSchema.safeParse(newStatus);
    if (!workspaceValidation.success || !taskValidation.success || !statusValidation.success) {
      return { error: "Invalid task update." };
    }

    const access = await getWorkspaceAccess(workspaceValidation.data, session.user.id);
    if (!access?.canWrite) return { error: "Access denied." };

    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskValidation.data, workSpaceId: workspaceValidation.data },
      { status: statusValidation.data },
      { new: true }
    );
    if (!updatedTask) return { error: "Task not found in this workspace." };

    revalidatePath(`/workspace/${access.workspace.slug}`);
    return { success: true };
  } catch (error) {
    console.error("Update task error", error);
    return { error: "Failed to update task status." };
  }
}
