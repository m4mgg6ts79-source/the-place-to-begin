"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-[#E5D9C5]">
        <h1 className="text-2xl font-medium mb-6">Welcome back</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-4 py-2" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-4 py-2" required />
          </div>
          <button type="submit" className="w-full bg-[#4E5C4B] text-white py-2.5 rounded-lg">
            Sign in
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-center text-red-600">{message}</p>}
        <p className="mt-6 text-center text-sm">
          Don’t have an account? <Link href="/signup" className="underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}