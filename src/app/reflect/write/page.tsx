"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function WriteForm() {
  const searchParams = useSearchParams();
  const question = searchParams.get("q") || "What is on your mind right now?";
  const pillar = searchParams.get("pillar") || "Reflect";

  const [response, setResponse] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!response.trim()) return;

    const entry = {
      id: Date.now(),
      question,
      pillar,
      response: response.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("reflections") || "[]");
    existing.unshift(entry);
    localStorage.setItem("reflections", JSON.stringify(existing));

    setSaved(true);
  };

  if (saved) {
    return (
      <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-8 text-center">
        <p className="font-serif text-xl text-[#4E5C4B] mb-2">Saved</p>
        <p className="text-[#4E5C4B]/70 mb-6">Your reflection is private and stored on this device.</p>
        <a
          href="/reflect"
          className="inline-flex px-5 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a]"
        >
          Back to Reflect
        </a>
      </div>
    );
  }

  return (
    <>
      <a
        href="/reflect"
        className="text-sm text-[#4E5C4B]/70 hover:text-[#4E5C4B] hover:underline underline-offset-4 mb-6 inline-block"
      >
        ← Back to Reflect
      </a>

      <p className="text-xs uppercase tracking-widest text-[#ABBFA1] font-medium mb-3">
        {pillar}
      </p>
      <h1 className="font-serif text-2xl sm:text-3xl text-[#4E5C4B] leading-snug mb-8">
        {question}
      </h1>

      <textarea
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        placeholder="Write whatever comes to mind..."
        className="w-full min-h-[280px] bg-white/50 border border-[#EBDCC4] rounded-2xl p-6 text-[#4E5C4B] placeholder:text-[#4E5C4B]/40 focus:outline-none focus:border-[#ABBFA1] resize-none leading-relaxed"
      />

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={!response.trim()}
          className="px-6 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Save reflection
        </button>
        <a
          href="/reflect"
          className="text-sm text-[#4E5C4B]/70 hover:text-[#4E5C4B] hover:underline underline-offset-4"
        >
          Cancel
        </a>
      </div>
    </>
  );
}

export default function WriteReflectionPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <a href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Dashboard</a>
            <a href="/reflect" className="text-[#4E5C4B] font-medium underline underline-offset-4">Reflect</a>
            <a href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Activities</a>
            <a href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Community</a>
            <a href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Progress</a>
          </nav>
          <div className="relative group">
            <button className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Menu
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 border border-[#EBDCC4] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-30 py-2">
              <a href="/dashboard" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Dashboard</a>
              <a href="/reflect" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Reflect</a>
              <a href="/activities" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Activities</a>
              <a href="/community" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Community</a>
              <a href="/progress" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Progress</a>
              <a href="/profile" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Profile</a>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12 lg:py-16">
        <Suspense fallback={<p className="text-[#4E5C4B]/60">Loading...</p>}>
          <WriteForm />
        </Suspense>
      </main>
    </div>
  );
}