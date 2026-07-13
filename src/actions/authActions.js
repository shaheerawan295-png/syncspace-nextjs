"use server";

import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";
import { registrationSchema } from "@/validations/validations";

function readFormValue(formData, key) {
  const value = formData.get(key) ?? formData.get(`_1_${key}`);
  return typeof value === "string" ? value : "";
}

export async function registerUser(formData) {
  try {
    await dbConnect();
    const validation = registrationSchema.safeParse({
      name: readFormValue(formData, "name"),
      email: readFormValue(formData, "email"),
      password: readFormValue(formData, "password"),
    });
    if (!validation.success) {
      return { error: validation.error.issues[0].message };
    }

    const { name, email, password } = validation.data;
    const normalizedEmail = email.toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return { error: "Email already registered." };

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email: normalizedEmail, password: hashedPassword });
    return { success: "Account created successfully" };
  } catch (error) {
    console.error("Signup error", error);
    if (error?.code === 11000) return { error: "Email already registered." };
    return { error: "Something went wrong. Please try again." };
  }
}

export async function loginUser(formData) {
  const email = typeof formData?.email === "string" ? formData.email.trim() : "";
  const password = typeof formData?.password === "string" ? formData.password : "";
  if (!email || !password) return { error: "All fields must be filled." };

  try {
    const result = await signIn("credentials", {
      email: email.toLowerCase(),
      password,
      redirect: false,
    });
    if (result?.error) return { error: "Invalid email or password." };
    return { success: true };
  } catch (error) {
    if (error?.message === "NEXT_REDIRECT") throw error;
    return { error: "Invalid email or password." };
  }
}
