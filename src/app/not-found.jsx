import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0e0914] px-6 text-[#f7f5ff]">
      <div className="w-full max-w-md rounded-xl border border-[#271b36] bg-[#150e1f] p-8 text-center shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
        {/* Error Code Highlight */}
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#baff29]">
          Error 404
        </p>
        
        <h1 className="mt-4 text-4xl font-black tracking-tight text-[#f7f5ff]">
          Lost in Space?
        </h1>
        
        <p className="mt-4 text-sm leading-relaxed text-[#a99dba]">
          The coordinates you entered don't match any active workspace. The page might have been moved, deleted, or never existed in the first place.
        </p>

        <div className="mt-8">
          <Link
            href="/workspace"
            className="inline-block w-full rounded-lg bg-[#8cb800] px-5 py-3 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] focus:outline-none focus:ring-2 focus:ring-[#baff29]"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}