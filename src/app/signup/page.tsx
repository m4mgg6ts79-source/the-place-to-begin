"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { first_name: firstName },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="font-serif text-2xl tracking-tight">
            The Place to Begin
          </Link>
          <p className="text-[#4E5C4B]/70 mt-2 text-sm">You just need somewhere to start</p>
        </div>

        <form onSubmit={handleSignup} className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">First name</label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40"
              placeholder="Alex"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#EBDCC4] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ABBFA1]/40"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-[#C57B57] bg-[#C57B57]/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4E5C4B] text-[#F7F1E9] rounded-full py-2.5 text-sm font-medium hover:opacity-95 transition disabled:opacity-60"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>

          <p className="text-center text-sm text-[#4E5C4B]/70">
            Already have an account?{" "}
            <Link href="/login" className="text-[#4E5C4B] hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}