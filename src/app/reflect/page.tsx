"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Reflection = {
  id: string;
  content: string;
  question: string | null;
  created_at: string;
};

export default function ReflectPage() {
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError("Not logged in");
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from("reflections")
        .select("id, content, question, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (fetchError) {
        console.error(fetchError);
        setError(fetchError.message);
      } else {
        setReflections(data || []);
      }
      setLoading(false);
    };

    load();
  }, []);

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
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-serif text-[#4E5C4B] mb-2">Your reflections</h1>
          <p className="text-[#4E5C4B]/70">Private notes from your journey.</p>
        </div>

        {loading ? (
          <p className="text-[#4E5C4B]/60">Loading...</p>
        ) : error ? (
          <p className="text-red-700 text-sm">{error}</p>
        ) : reflections.length === 0 ? (
          <div className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-8 text-center">
            <p className="text-[#4E5C4B]/70 mb-4">You haven’t saved any reflections yet.</p>
            <Link
              href="/reflect/write"
              className="inline-flex px-5 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a]"
            >
              Write one
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {reflections.map((r) => (
              <div
                key={r.id}
                className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-6"
              >
                {r.question && (
                  <p className="text-sm text-[#ABBFA1] font-medium mb-2">{r.question}</p>
                )}
                <p className="text-[#4E5C4B] leading-relaxed whitespace-pre-wrap">{r.content}</p>
                <p className="text-xs text-[#4E5C4B]/50 mt-4">
                  {new Date(r.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}