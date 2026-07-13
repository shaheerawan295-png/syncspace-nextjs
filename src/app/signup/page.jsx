"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/actions/authActions";

export default function SignUp() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData) {
    setError("");
    setSuccess("");
    setLoading(true);
    const result = await registerUser(formData);
    setLoading(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    setSuccess(result.success);
    setTimeout(() => router.push("/login"), 1200);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0e0914] px-4 py-10 text-[#f7f5ff]">
      <section className="w-full max-w-md rounded-2xl border border-[#271b36] bg-[#150e1f] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.4)]">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#baff29]">SyncSpace</p>
        <h1 className="text-center text-3xl font-black">Create your account</h1>
        <p className="mt-2 text-center text-sm text-[#a99dba]">Start building a calmer way to collaborate.</p>

        {error && <p className="mt-6 rounded-lg border border-[#754b86] bg-[#25152f] p-3 text-sm text-[#f3c4ff]">{error}</p>}
        {success && <p className="mt-6 rounded-lg border border-[#526b2d] bg-[#202b17] p-3 text-sm text-[#baff29]">{success}</p>}

        <form action={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#d9d2e7]">Full name</label>
            <input type="text" name="name" required minLength={2} maxLength={80} autoComplete="name" className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-[#f7f5ff] focus:border-[#baff29] focus:outline-none" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#d9d2e7]">Email address</label>
            <input type="email" name="email" required autoComplete="email" className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-[#f7f5ff] focus:border-[#baff29] focus:outline-none" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#d9d2e7]">Password</label>
            <input type="password" name="password" required minLength={8} maxLength={128} autoComplete="new-password" className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-[#f7f5ff] focus:border-[#baff29] focus:outline-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#8cb800] py-2.5 font-bold text-[#0e0914] transition hover:bg-[#769c00] disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#a99dba]">Already a member? <Link href="/login" className="font-bold text-[#baff29] hover:underline">Sign in</Link></p>
      </section>
    </main>
  );
}
