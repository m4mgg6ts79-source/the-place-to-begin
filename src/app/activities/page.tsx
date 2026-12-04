"use client";

import Link from "next/link";
import { useState } from "react";

const popular = [
  {
    title: "Walk with no distractions",
    time: "15 min",
    pillar: "Reconnect with the world",
    why: "Helps you slow down and notice what’s around you.",
    how: [
      "Go for a walk and put your phone on silent.",
      "Walk somewhere familiar or new.",
      "Notice three things you can see, hear, and feel.",
      "Keep your attention on the walk itself.",
    ],
  },
  {
    title: "Three good things",
    time: "5 min",
    pillar: "Look after yourself",
    why: "Trains your brain to notice what’s going well.",
    how: [
      "At the end of the day, write down three things that went well.",
      "They can be small.",
      "Add one reason why each happened.",
      "Do this for a few days and notice the shift.",
    ],
  },
  {
    title: "Reach out to someone",
    time: "5 min",
    pillar: "Build connections",
    why: "Small contact can lift your mood and theirs.",
    how: [
      "Think of one person you appreciate.",
      "Send a short message — no need for a long chat.",
      "You can just say you’ve been thinking of them.",
      "No expectation of a reply needed.",
    ],
  },
];

const allActivities = [
  ...popular,
  {
    title: "Name your values",
    time: "10 min",
    pillar: "Discover yourself",
    why: "Helps you understand what actually matters to you.",
    how: [
      "Write down words that feel important to how you want to live.",
      "Aim for 3–5.",
      "Circle the one that feels strongest right now.",
      "Keep the list somewhere you can see it.",
    ],
  },
  {
    title: "Try something new",
    time: "20 min",
    pillar: "Find experiences",
    why: "Breaks routine and can spark interest.",
    how: [
      "Pick one small thing you’ve been curious about.",
      "It doesn’t have to be big or impressive.",
      "Do it for just a short time.",
      "Notice how it felt afterwards.",
    ],
  },
  {
    title: "One intentional choice",
    time: "Ongoing",
    pillar: "Explore your ambitions",
    why: "Small choices add up over time.",
    how: [
      "Choose one small action that moves you toward something you care about.",
      "Do it today.",
      "It can be tiny.",
      "Notice that you did it.",
    ],
  },
];

export default function ActivitiesPage() {
  const [open, setOpen] = useState<string | null>(null);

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
            <Link href="/activities" className="text-[#4E5C4B] font-medium underline underline-offset-4">Activities</Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/profile" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">Profile</Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-serif text-[#4E5C4B] mb-3">Activities</h1>
          <p className="text-[#4E5C4B]/70 max-w-xl">
            Small, doable things. Pick one that feels right today.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-xl font-serif mb-6 text-[#4E5C4B]">Most popular</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {popular.map((item) => (
              <button
                key={item.title}
                onClick={() => setOpen(item.title)}
                className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-5 text-left hover:bg-white transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">{item.title}</h3>
                  <span className="text-xs bg-[#EBDCC4] px-2 py-1 rounded-full">{item.time}</span>
                </div>
                <p className="text-sm text-[#4E5C4B]/70">{item.why}</p>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-serif mb-6 text-[#4E5C4B]">All activities</h2>
          <div className="space-y-3">
            {allActivities.map((item) => (
              <div
                key={item.title}
                className="bg-white/50 border border-[#EBDCC4] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === item.title ? null : item.title)}
                  className="w-full text-left p-5 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium">{item.title}</h3>
                      <span className="text-xs text-[#4E5C4B]/50">{item.time}</span>
                    </div>
                    <p className="text-sm text-[#4E5C4B]/70 mt-1">{item.pillar}</p>
                  </div>
                  <span className="text-[#4E5C4B]/40">{open === item.title ? "−" : "+"}</span>
                </button>

                {open === item.title && (
                  <div className="px-5 pb-5 pt-1 border-t border-[#EBDCC4]/60">
                    <p className="text-sm text-[#4E5C4B]/80 mb-4">{item.why}</p>
                    <p className="text-sm font-medium mb-2">How to do it</p>
                    <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#4E5C4B]/80">
                      {item.how.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}