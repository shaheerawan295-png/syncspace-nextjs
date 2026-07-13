"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUser } from "@/actions/authActions";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    if (!email || !password) {
      setError("Please fill in every field.");
      return;
    }

    setLoading(true);
    const result = await loginUser({ email, password });
    setLoading(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    router.push("/workspace");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0e0914] px-4 py-10 text-[#f7f5ff]">
      <section className="w-full max-w-md rounded-2xl border border-[#271b36] bg-[#150e1f] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.4)]">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#baff29]">SyncSpace</p>
        <h1 className="text-center text-3xl font-black">Welcome back</h1>
        <p className="mt-2 text-center text-sm text-[#a99dba]">Your workspace is ready when you are.</p>

        {error && <p className="mt-6 rounded-lg border border-[#754b86] bg-[#25152f] p-3 text-sm text-[#f3c4ff]">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#d9d2e7]">Email address</label>
            <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#d9d2e7]">Password</label>
            <input type="password" name="password" required autoComplete="current-password" placeholder="••••••••" className="w-full rounded-lg border border-[#271b36] bg-[#0e0914] p-2.5 text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#8cb800] py-2.5 font-bold text-[#0e0914] transition hover:bg-[#769c00] disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#a99dba]">
          Don&apos;t have an account? <Link href="/signup" className="font-bold text-[#baff29] hover:underline">Sign up</Link>
        </p>
      </section>
    </main>
  );
}
