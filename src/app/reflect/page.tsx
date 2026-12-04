"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ReflectPage() {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (!user) {
        router.push("/login");
      }
    };
    getUser();
  }, [supabase, router]);

  const handleSave = async () => {
    if (!content.trim() || !user) return;
    setSaving(true);
    setMessage("");

    const { error } = await supabase.from("reflections").insert({
      user_id: user.id,
      content: content.trim(),
    });

    if (error) {
      console.error(error);
      setMessage("Could not save. Try again.");
    } else {
      setMessage("Saved!");
      setContent("");
    }
    setSaving(false);
  };

  if (!user) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-[#4E5C4B] mb-6">Reflect</h1>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What’s on your mind today?"
        className="w-full h-48 p-4 border border-[#EBDCC4] rounded-lg bg-[#F7F1E9] focus:outline-none focus:ring-2 focus:ring-[#C57B57]"
      />
      <button
        onClick={handleSave}
        disabled={saving || !content.trim()}
        className="mt-4 px-6 py-3 bg-[#4E5C4B] text-white rounded-lg disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save reflection"}
      </button>
      {message && <p className="mt-4 text-[#4E5C4B]">{message}</p>}
    </div>
  );
}