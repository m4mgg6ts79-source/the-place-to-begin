"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const prompts = [
  { pillar: "Discover yourself", question: "What are three things that made you feel good this week?" },
  { pillar: "Discover yourself", question: "What values matter most to you right now?" },
  { pillar: "Build connections", question: "Who is someone you would like to reconnect with?" },
  { pillar: "Build connections", question: "What does a good conversation feel like to you?" },
  { pillar: "Find experiences", question: "What is one small new thing you could try this week?" },
  { pillar: "Find experiences", question: "When did you last feel truly present?" },
  { pillar: "Explore your ambitions", question: "What would you do if you knew you could not fail?" },
  { pillar: "Explore your ambitions", question: "What is one step toward something you care about?" },
  { pillar: "Reconnect with the world", question: "Where do you feel most at ease outdoors?" },
  { pillar: "Reconnect with the world", question: "What in the world around you brings you calm?" },
  { pillar: "Look after yourself", question: "What is one way you can be kinder to yourself today?" },
  { pillar: "Look after yourself", question: "What does rest look like for you right now?" },
];

type Reflection = {
  id: string;
  content: string;
  created_at: string;
};

export default function ReflectPage() {
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    loadReflections();
  }, []);

  const loadReflections = async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data } = await supabase
      .from("reflections")
      .select("id, content, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setReflections(data || []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this reflection?")) return;

    const supabase = createClient();
    const { error } = await supabase
      .from("reflections")
      .delete()
      .eq("id", id);

    if (!error) {
      setReflections((prev) => prev.filter((r) => r.id !== id));
      if (openId === id) setOpenId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Dashboard</Link>
            <Link href="/reflect" className="text-[#4E5C4B] font-medium underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Activities</Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/profile" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">Profile</Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-serif text-[#4E5C4B] mb-2">Reflect</h1>
          <p className="text-[#4E5C4B]/70">Choose a prompt or look back at what you’ve written.</p>
        </div>

        <section className="mb-16">
          <h2 className="font-serif text-xl text-[#4E5C4B] mb-6">Prompts</h2>
          <div className="space-y-3">
            {prompts.map((p, i) => (
              <Link
                key={i}
                href={`/reflect/write?q=${encodeURIComponent(p.question)}&pillar=${encodeURIComponent(p.pillar)}`}
                className="block bg-white/50 border border-[#EBDCC4] rounded-2xl p-5 hover:bg-white/80 transition-colors"
              >
                <p className="text-xs uppercase tracking-widest text-[#ABBFA1] font-medium mb-1">{p.pillar}</p>
                <p className="text-[#4E5C4B]">{p.question}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <button
            onClick={() => setShowSaved(!showSaved)}
            className="flex items-center justify-between w-full text-left font-serif text-xl text-[#4E5C4B] mb-4"
          >
            <span>Your reflections ({reflections.length})</span>
            <span className="text-sm text-[#4E5C4B]/60">{showSaved ? "▲" : "▼"}</span>
          </button>

          {showSaved && (
            <div>
              {loading ? (
                <p className="text-[#4E5C4B]/60">Loading...</p>
              ) : reflections.length === 0 ? (
                <p className="text-[#4E5C4B]/60">None yet.</p>
              ) : (
                <div className="space-y-3">
                  {reflections.map((r) => (
                    <div key={r.id} className="bg-white/50 border border-[#EBDCC4] rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpenId(openId === r.id ? null : r.id)}
                        className="w-full text-left p-5 flex items-start justify-between gap-4"
                      >
                        <div className="flex-1">
                          <p className="text-[#4E5C4B] line-clamp-2">
                            {r.content.slice(0, 120)}{r.content.length > 120 ? "…" : ""}
                          </p>
                          <p className="text-xs text-[#4E5C4B]/50 mt-2">
                            {new Date(r.created_at).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <span className="text-xs text-[#4E5C4B]/50 mt-1">{openId === r.id ? "▲" : "▼"}</span>
                      </button>

                      {openId === r.id && (
                        <div className="px-5 pb-5 border-t border-[#EBDCC4]/50">
                          <p className="text-[#4E5C4B] leading-relaxed whitespace-pre-wrap pt-4">{r.content}</p>
                          <button
                            onClick={() => handleDelete(r.id)}
                            className="mt-4 text-sm text-red-700 hover:text-red-800"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}