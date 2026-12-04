"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header({ active = "" }: { active?: string }) {
  const [open, setOpen] = useState(false);

  const linkClass = (name: string) =>
    active === name
      ? "text-base font-medium underline underline-offset-4"
      : "hover:text-[#4E5C4B] hover:underline underline-offset-4";

  async function handleLogout() {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="font-serif text-xl tracking-tight">
          The Place to Begin
        </Link>

        <nav className="hidden sm:flex items-center gap-7 text-sm text-[#4E5C4B]/80">
          <Link href="/dashboard" className={linkClass("dashboard")}>Dashboard</Link>
          <Link href="/reflect" className={linkClass("reflect")}>Reflect</Link>
          <Link href="/activities" className={linkClass("activities")}>Activities</Link>
          <Link href="/community" className={linkClass("community")}>Community</Link>
          <Link href="/progress" className={linkClass("progress")}>Progress</Link>
        </nav>

        <div
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button className="flex items-center gap-1 text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] py-2">
            Menu
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 top-full pt-2 z-30">
              <div className="w-48 bg-white border border-[#EBDCC4] rounded-xl shadow-sm py-2">
                <Link href="/dashboard" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Dashboard</Link>
                <Link href="/reflect" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Reflect</Link>
                <Link href="/activities" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Activities</Link>
                <Link href="/community" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Community</Link>
                <Link href="/progress" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Progress</Link>
                <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Profile</Link>
                <div className="border-t border-[#EBDCC4] my-1" />
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm hover:bg-[#F7F1E9]">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}