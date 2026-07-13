import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#0e0914] px-6 py-16 text-[#f7f5ff]">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#271b36] bg-[#150e1f] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.45)] sm:p-14">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#51336b]/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[#8cb800]/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#baff29]">Tokyo violet / wasabi</p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-7xl">Work in perfect sync.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#d9d2e7]">
            SyncSpace gives every team a clear command center for work, conversations, and momentum.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="rounded-lg bg-[#8cb800] px-5 py-3 text-center font-bold text-[#0e0914] transition hover:bg-[#769c00]">
              Create your account
            </Link>
            <Link href="/login" className="rounded-lg border border-[#514271] px-5 py-3 text-center font-bold text-[#f7f5ff] transition hover:border-[#baff29] hover:text-[#baff29]">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
