"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between border-b border-[#E5D9C5]/50">
      <Link href="/dashboard" className="text-xl font-medium">
        The Place to Begin
      </Link>

      <div 
        className="relative"
        onMouseLeave={() => setOpen(false)}
      >
        <button
          onClick={() => setOpen(!open)}
          className="text-sm border border-[#4E5C4B] px-4 py-2 rounded-full"
        >
          Menu
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#E5D9C5] rounded-xl shadow-xl py-2 z-50">
            <Link href="/dashboard" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Dashboard</Link>
            <Link href="/reflect" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Reflect</Link>
            <Link href="/activities" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Activities</Link>
            <Link href="/community" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Community</Link>
            <Link href="/progress" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Progress</Link>
            <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]" onClick={() => setOpen(false)}>Profile</Link>
            <button
              onClick={async () => {
                await supabase.auth.signOut();
                window.location.href = "/";
              }}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-[#F7F1E9]"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}