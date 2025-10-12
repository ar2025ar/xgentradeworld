"use client";
import Link from "next/link";
import { useState } from "react";

export default function TopBar() {
  const [q, setQ] = useState("");
  return (
    <div className="w-full border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold text-xl">XGenTradeWorld</Link>
        <div className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e)=>setQ(e.target.value)}
            placeholder="Search…"
            className="rounded-md bg-zinc-900 border border-white/10 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
          />
          <Link href="/signin" className="text-sm hover:underline">Sign in</Link>
          <Link href="/signup" className="text-sm rounded-md bg-blue-600 px-3 py-2">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
