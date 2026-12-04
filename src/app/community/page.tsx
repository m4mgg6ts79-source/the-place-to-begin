"use client";

import Link from "next/link";
import { useState } from "react";

const posts = [
  {
    name: "Alex",
    time: "2 hours ago",
    pillar: "Look after yourself",
    content: "Tried the three good things thing tonight. One of them was just sitting outside for ten minutes instead of going straight back to my phone. It was quieter than I expected.",
    replies: 4,
  },
  {
    name: "Sam",
    time: "5 hours ago",
    pillar: "Build connections",
    content: "Messaged someone I haven’t spoken to in a while. Kept it short. They replied almost straight away. Didn’t realise how much I’d missed the back and forth.",
    replies: 7,
  },
  {
    name: "Jordan",
    time: "Yesterday",
    pillar: "Reconnect with the world",
    content: "Went for a walk with my phone on silent. Ended up noticing a tree I walk past all the time. Felt strange how much I normally miss.",
    replies: 3,
  },
  {
    name: "Riley",
    time: "Yesterday",
    pillar: "Find experiences",
    content: "Cooked something I’d never made before. It wasn’t great, but I actually paid attention while I was doing it. Might try again.",
    replies: 5,
  },
];

export default function CommunityPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Dashboard</Link>
            <Link href="/reflect" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Activities</Link>
            <Link href="/community" className="text-[#4E5C4B] font-medium underline underline-offset-4">Community</Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/profile" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">Profile</Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12 lg:py-16">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-serif text-[#4E5C4B] mb-2">Community</h1>
          <p className="text-[#4E5C4B]/70">
            People figuring it out, one small step at a time.
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="w-full bg-[#4E5C4B] text-[#F7F1E9] rounded-2xl py-4 mb-8 text-sm font-medium hover:opacity-95 transition"
        >
          Share something
        </button>

        {open && (
          <div className="bg-white/70 border border-[#EBDCC4] rounded-2xl p-5 mb-8">
            <textarea
              placeholder="What’s on your mind? No need for it to be big."
              className="w-full bg-transparent resize-none outline-none text-[#4E5C4B] placeholder:text-[#4E5C4B]/40 min-h-[100px]"
            />
            <div className="flex justify-end gap-3 mt-3">
              <button
                onClick={() => setOpen(false)}
                className="text-sm text-[#4E5C4B]/60"
              >
                Cancel
              </button>
              <button className="bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full px-5 py-2">
                Post
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {posts.map((post, i) => (
            <div
              key={i}
              className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#ABBFA1]/40 flex items-center justify-center text-sm">
                    {post.name[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{post.name}</p>
                    <p className="text-xs text-[#4E5C4B]/50">{post.time}</p>
                  </div>
                </div>
                <span className="text-xs bg-[#ABBFA1]/20 text-[#4E5C4B] px-2.5 py-1 rounded-full">
                  {post.pillar}
                </span>
              </div>
              <p className="text-[#4E5C4B] leading-relaxed text-sm">
                {post.content}
              </p>
              <p className="text-xs text-[#4E5C4B]/50 mt-4">
                {post.replies} replies
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}