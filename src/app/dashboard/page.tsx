"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const check = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);
      }
    };
    check();
  }, [supabase, router]);

  if (!user) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-border/40 bg-cream/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-olive font-medium text-lg">
            The Place to Begin
          </Link>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-muted">
            <Link href="/dashboard" className="text-olive font-medium hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
              Dashboard
            </Link>
            <Link href="/reflect" className="hover:text-olive hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
              Reflect
            </Link>
            <Link href="/activities" className="hover:text-olive hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
              Activities
            </Link>
            <Link href="/community" className="hover:text-olive hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
              Community
            </Link>
            <Link href="/progress" className="hover:text-olive hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
              Progress
            </Link>
          </nav>
          <Link href="/profile" className="text-sm text-muted hover:text-olive hover:underline underline-offset-4 transition-all hover:-translate-y-0.5">
            Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <div className="mb-10">
          <h1 className="text-2xl 