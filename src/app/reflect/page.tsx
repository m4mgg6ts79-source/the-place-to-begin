"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ReflectPage() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const prompt = "What is one small thing that made you feel more like yourself this week?";

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase.from("reflections").insert({
      user_id: user.id,
      prompt,
      response,
      pillar: "discover",
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    setSaved(true);
    setLoading(false);
    setTimeout(() => router.push("/dashboard"), 1200);
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-border/40 bg-cream/95">
        <div className="mx-auto max-w-3xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-olive font-medium">← Dashboard</Link>
          <span className="text-sm text-muted">Reflect</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <p className="text-sm text-sage font-medium mb-3 tracking-wide">Today’s invitation</p>
        <h1 className="text-2xl sm:text-3xl text-olive font-medium mb-8 leading-snug">
          {prompt}
        </h1>

        {saved ? (
          <div className="text-center py-12">
            <p className="text-olive text-lg">Saved. Well done for pausing.</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            <textarea
              required
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Write whatever comes up…"
              className="w-full min-h-[200px] p-5 rounded-2xl border border-border bg-white text-olive placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-sage/40"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full sm:w-auto disabled:opacity-60"
            >
              {loading ? "Saving…" : "Save reflection"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}