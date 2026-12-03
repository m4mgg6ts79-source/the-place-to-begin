"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="min-h-screen bg-[#F7F1E9]" />;

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F1E9] flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Please log in to view your dashboard.</p>
          <Link href="/login" className="bg-[#4E5C4B] text-white px-6 py-2 rounded-full">Log in</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between border-b border-[#E5D9C5]/50">
        <Link href="/" className="text-xl font-medium">The Place to Begin</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/profile" className="hover:underline">Profile</Link>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = "/";
            }}
            className="hover:underline"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-1">Welcome back</h1>
        <p className="text-[#5C5C5C] mb-10">A gentle next step for today.</p>

        <div className="bg-white p-7 rounded-2xl border border-[#E5D9C5] mb-8">
          <p className="text-sm text-[#5C5C5C] mb-1">Today’s invitation</p>
          <h2 className="text-xl font-medium mb-3">Take five quiet minutes</h2>
          <p className="text-[#5C5C5C]">Notice how you’re feeling right now. No need to change anything.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Link href="/reflect" className="bg-white p-6 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B] transition">
            <h3 className="font-medium mb-1">Reflect</h3>
            <p className="text-sm text-[#5C5C5C]">A quiet space for your thoughts</p>
          </Link>
          <Link href="/activities" className="bg-white p-6 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B] transition">
            <h3 className="font-medium mb-1">Activities</h3>
            <p className="text-sm text-[#5C5C5C]">Small things you can try</p>
          </Link>
          <Link href="/community" className="bg-white p-6 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B] transition">
            <h3 className="font-medium mb-1">Community</h3>
            <p className="text-sm text-[#5C5C5C]">Share if you want</p>
          </Link>
          <Link href="/progress" className="bg-white p-6 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B] transition">
            <h3 className="font-medium mb-1">Progress</h3>
            <p className="text-sm text-[#5C5C5C]">A quiet record of your steps</p>
          </Link>
        </div>
      </main>
    </div>
  );
}