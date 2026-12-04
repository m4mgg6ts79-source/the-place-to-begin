"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Reflection = {
  id: string;
  content: string;
  created_at: string;
};

const dailyPrompts = [
  "Name 5 things you’re grateful for today.",
  "What’s one small thing that made you smile recently?",
  "How are you feeling right now, in one or two words?",
  "What’s something you did today that you’re proud of?",
  "Name 3 things that are going well in your life at the moment.",
  "What would make today feel a little better?",
  "Who or what are you thankful for right now?",
  "What’s one thing you can let go of today?",
  "Describe a moment from this week that felt meaningful.",
  "What are you looking forward to?",
  "Name 5 things you can see, hear or feel around you right now.",
  "What’s one kind thing you can do for yourself today?",
  "What matters most to you at the moment?",
  "Write about a small win from the last few days.",
  "How can you be a little kinder to yourself today?",
];

export default function ReflectPage() {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<any>(null);
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [todayPrompt, setTodayPrompt] = useState("");
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    // Pick a prompt based on the day of the year so it changes daily
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    setTodayPrompt(dailyPrompts[dayOfYear % dailyPrompts.length]);
  }, []);

  const loadReflections = async (userId: string) => {
    setLoadingList(true);
    const { data, error } = await supabase
      .from("reflections")
      .select("id, content, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load list: " + error.message);
    } else {
      setReflections(data || []);
    }
    setLoadingList(false);
  };

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (!user) {
        router.push("/login");
        return;
      }
      await loadReflections(user.id);
    };
    init();
  }, []);

  const handleSave = async () => {
    if (!content.trim() || !user) return;
    setSaving(true);
    setMessage("");

    const { error } = await supabase.from("reflections").insert({
      user_id: user.id,
      content: content.trim(),
    });

    if (error) {
      setMessage("Error: " + error.message);
    } else {
      setMessage("Saved!");
      setContent("");
      await loadReflections(user.id);
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("reflections").delete().eq("id", id);
    if (error) {
      setMessage("Delete failed: " + error.message);
    } else {
      setReflections((prev) => prev.filter((r) => r.id !== id));
    }
  };

  if (!user) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <button
        onClick={() => router.push("/dashboard")}
        className="mb-6 text-[#4E5C4B] underline"
      >
        ← Back to dashboard
      </button>

      <h1 className="text-3xl font-bold text-[#4E5C4B] mb-2">Reflect</h1>
      <p className="text-[#4E5C4B]/80 mb-6">{todayPrompt}</p>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write as much or as little as you like…"
        className="w-full h-40 p-4 border border-[#EBDCC4] rounded-lg bg-[#F7F1E9] focus:outline-none focus:ring-2 focus:ring-[#C57B57]"
      />
      <button
        onClick={handleSave}
        disabled={saving || !content.trim()}
        className="mt-4 px-6 py-3 bg-[#4E5C4B] text-white rounded-lg disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save reflection"}
      </button>
      {message && <p className="mt-4 text-[#4E5C4B]">{message}</p>}

      <div className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold text-[#4E5C4B]">Your reflections</h2>
        {loadingList && <p>Loading...</p>}
        {!loadingList && reflections.length === 0 && (
          <p className="text-[#4E5C4B]/70">Nothing saved yet.</p>
        )}
        {reflections.map((r) => (
          <div
            key={r.id}
            className="p-4 bg-[#F7F1E9] border border-[#EBDCC4] rounded-lg"
          >
            <p className="whitespace-pre-wrap">{r.content}</p>
            <div className="mt-3 flex justify-between items-center text-sm text-[#4E5C4B]/60">
              <span>{new Date(r.created_at).toLocaleDateString()}</span>
              <button
                onClick={() => handleDelete(r.id)}
                className="text-[#C57B57] hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}