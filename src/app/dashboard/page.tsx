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
      {/* Top nav */}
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
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl text-olive font-medium mb-1">
            Welcome back
          </h1>
          <p className="text-muted">Here’s a gentle place to begin today.</p>
        </div>

        {/* Main grid: content + side panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          {/* Left column */}
          <div className="space-y-6">
            {/* Today’s invitation */}
            <div className="card border-sage/30">
              <p className="text-sm text-sage font-medium mb-2 tracking-wide">
                Today’s invitation
              </p>
              <h2 className="text-olive text-xl font-medium mb-3 leading-snug">
                What is one small thing that made you feel more like yourself this week?
              </h2>
              <p className="text-muted text-sm mb-6 leading-relaxed">
                Take a few quiet minutes to notice. There’s no right answer — just an honest one.
              </p>
              <Link href="/reflect" className="btn-primary text-sm inline-flex">
                Reflect on this
              </Link>
            </div>

            {/* Quick actions grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/reflect"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-olive font-medium mb-1 hover:underline underline-offset-4">Reflect</p>
                <p className="text-xs text-muted">Guided prompts</p>
              </Link>
              <Link
                href="/activities"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-olive font-medium mb-1 hover:underline underline-offset-4">Activities</p>
                <p className="text-xs text-muted">Small steps</p>
              </Link>
              <Link
                href="/community"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-olive font-medium mb-1 hover:underline underline-offset-4">Community</p>
                <p className="text-xs text-muted">Share & encourage</p>
              </Link>
            </div>
          </div>

          {/* Right side panel */}
          <aside className="space-y-5">
            <div className="card">
              <h3 