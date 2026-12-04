"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

function WriteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const question = searchParams.get("q") || "What is on your mind right now?";
  const pillar = searchParams.get("pillar") || "Reflect";

  const [response, setResponse] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Reset the text box whenever the question changes
  useEffect(() => {
    setResponse("");
    setSaved(false);
    setError("");
  }, [question]);

  const handleSave = async () => {
    if (!response.trim()) return;
    setSaving(true);
    setError("");

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError("Please log in to save your reflection.");
        setSaving(false);
        return;
      }

      const { error: insertError } = await supabase
        .from("reflections")
        .insert({
          user_id: user.id,
          question,
          pillar,
          response: response.trim(),
        });

      if (insertError) {
        console.error(insertError);
        setError(insertError.message || "Could not save. Please try again.");
        setSaving(false);
        return;
      }

      setSaved(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const goBack = () => {
    router.push("/reflect");
  };

  return (
    <>
      <button
        onClick={goBack}
        className="text-sm text-[#4E5C4B]/70 hover:text-[#4E5C4B] hover:underline underline-offset-4 mb-6 inline-block"
      >
        ← Back to prompts
      </button>

      <p className="text-xs uppercase tracking-widest text-[#ABBFA1] font-medium mb-3">
        {pillar}
      </p>
      <h1 className="font-serif text-2xl sm:text-3xl text-[#4E5C4B] leading-snug mb-8">
        {question}
      </h1>

      {saved ? (
        <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-8 text-center">
          <p className="font-serif text-xl text-[#4E5C4B] mb-2">Saved</p>
          <p className="text-[#4E5C4B]/70 mb-6">Your reflection is private and stored.</p>
          <button
            onClick={goBack}
            className="inline-flex px-5 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a]"
          >
            Back to prompts
          </button>
        </div>
      ) : (
        <>
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Write whatever comes to mind..."
            className="w-full min-h-[280px] bg-white/50 border border-[#EBDCC4] rounded-2xl p-6 text-[#4E5C4B] placeholder:text-[#4E5C4B]/40 focus:outline-none focus:border-[#ABBFA1] resize-none leading-relaxed"
          />
          {error && (
            <p className="mt-3 text-sm text-red-700">{error}</p>
          )}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleSave}
              disabled={!response.trim() || saving}
              className="px-6 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {saving ? "Saving..." : "Save reflection"}
            </button>
            <button
              onClick={goBack}
              className="text-sm text-[#4E5C4B]/70 hover:text-[#4E5C4B] hover:underline underline-offset-4"
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default function WriteReflectionPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Dashboard</Link>
            <Link href="/reflect" className="text-[#4E5C4B] font-medium underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Activities</Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Community</Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">Progress</Link>
          </nav>
          <div className="relative group">
            <button className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Menu
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 border border-[#EBDCC4] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-30 py-2">
              <Link href="/dashboard" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Dashboard</Link>
              <Link href="/reflect" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Reflect</Link>
              <Link href="/activities" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Activities</Link>
              <Link href="/community" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Community</Link>
              <Link href="/progress" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Progress</Link>
              <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9]">Profile</Link>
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