"use client";

import Link from "next/link";
import { useState } from "react";

export default function ProfilePage() {
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>

          <nav className="hidden sm:flex items-center gap-7 text-sm text-[#4E5C4B]/80">
            <Link href="/dashboard" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Dashboard</Link>
            <Link href="/reflect" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Activities</Link>
            <Link href="/community" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>

          <div
            className="relative flex items-center gap-3"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <span className="text-base font-medium underline underline-offset-4">Profile</span>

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

      <main className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <div className="mb-10">
          <h1 className="text-3xl font-serif mb-2">About you</h1>
          <p className="text-[#4E5C4B]/70">
            A few details so the space can feel a little more like yours. All optional.
          </p>
        </div>

        <form className="space-y-8">
          <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Display name</label>
              <input
                type="text"
                placeholder="What you’d like to be called"
                className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Location (optional)</label>
              <input
                type="text"
                placeholder="City or region"
                className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">A little about you</label>
              <textarea
                rows={4}
                placeholder="Anything you’d like to share — where you are right now, what you’re exploring, or just a few words."
                className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40 resize-none"
              />
            </div>
          </div>

          <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 space-y-5">
            <h2 className="font-medium">What matters to you right now</h2>
            <p className="text-sm text-[#4E5C4B]/70 -mt-2">
              Optional. Helps shape suggestions and the community feed.
            </p>

            <div>
              <label className="block text-sm font-medium mb-1.5">Current intention</label>
              <textarea
                rows={3}
                placeholder="e.g. Take things one step at a time and notice what feels meaningful."
                className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Pillars you’re exploring</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {[
                  "Discover yourself",
                  "Build connections",
                  "Find experiences",
                  "Explore your ambitions",
                  "Reconnect with the world",
                  "Look after yourself",
                ].map((pillar) => (
                  <label key={pillar} className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-[#EBDCC4] text-[#4E5C4B]" />
                    <span>{pillar}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="bg-[#4E5C4B] text-[#F7F1E9] rounded-full px-6 py-2.5 text-sm font-medium hover:opacity-95 transition"
            >
              Save
            </button>
            <span className="text-sm text-[#4E5C4B]/60">You can change this anytime.</span>
          </div>
        </form>
      </main>
    </div>
  );
}