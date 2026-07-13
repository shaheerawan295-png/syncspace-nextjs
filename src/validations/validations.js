import { z } from "zod";

const objectIdPattern = /^[a-f\d]{24}$/i;

export const objectIdSchema = z
  .string()
  .trim()
  .regex(objectIdPattern, { message: "Invalid workspace ID" });

export const workspaceIdSchema = objectIdSchema;

export const workspaceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Workspace name is required" })
    .max(80, { message: "Workspace names must be 80 characters or fewer" }),
});

export const registrationSchema = z.object({
  name: z.string().trim().min(2, { message: "Enter your full name" }).max(80),
  email: z.string().trim().email({ message: "Enter a valid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }).max(128),
});

export const inviteMemberSchema = z.object({
  email: z.string().trim().email({ message: "Invalid email address" }),
  role: z.enum(["ADMIN", "MEMBER", "VIEWER"], { message: "Invalid role selected" }),
  workSpaceId: workspaceIdSchema,
});

export const taskSchema = z.object({
  title: z.string().trim().min(1, { message: "Task title is required" }).max(160),
  description: z.string().trim().max(5_000, { message: "Description is too long" }).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  workSpaceId: workspaceIdSchema,
});

export const taskStatusSchema = z.enum(["TODO", "IN_PROGRESS", "DONE"]);

export const chatMessageSchema = z
  .string()
  .trim()
  .min(1, { message: "Message cannot be empty" })
  .max(2_000, { message: "Messages must be 2,000 characters or fewer" });
