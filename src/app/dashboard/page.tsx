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
    return (
      <div className="min-h-screen bg-[#F7F1E9] flex items-center justify-center text-[#4E5C4B]">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      {/* Header */}
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight text-[#4E5C4B]">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B] font-medium underline-offset-4 hover:underline transition-all duration-200">
              Dashboard
            </Link>
            <Link href="/reflect" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Reflect
            </Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Activities
            </Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Community
            </Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Progress
            </Link>
          </nav>
          <Link href="/profile" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
            Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        {/* Welcome */}
        <div className="mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4E5C4B] tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-[#4E5C4B]/70 text-lg">
            Here’s a gentle place to begin today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
          {/* Left column */}
          <div className="space-y-8">
            {/* Today’s invitation */}
            <div className="bg-white/60 backdrop-blur-sm border border-[#EBDCC4] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
              <p className="text-sm uppercase tracking-widest text-[#ABBFA1] font-medium mb-3">
                Today’s invitation
              </p>
              <h2 className="font-serif text-2xl text-[#4E5C4B] leading-snug mb-4">
                What is one small thing that made you feel more like yourself this week?
              </h2>
              <p className="text-[#4E5C4B]/75 leading-relaxed mb-6">
                Take a few quiet minutes to notice. There’s no right answer — just an honest one.
              </p>
              <Link
                href="/reflect"
                className="inline-flex items-center px-5 py-2.5 bg-[#4E5C4B] text-[#F7F1E9] text-sm rounded-full hover:bg-[#3d4a3a] transition-colors duration-200"
              >
                Reflect on this
              </Link>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { href: "/reflect", title: "Reflect", sub: "Guided prompts" },
                { href: "/activities", title: "Activities", sub: "Small steps" },
                { href: "/community", title: "Community", sub: "Share & encourage" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <p className="font-medium text-[#4E5C4B]">{item.title}</p>
                  <p className="text-xs text-[#4E5C4B]/60 mt-1">{item.sub}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <aside className="space-y-6">
            <div className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-serif text-lg text-[#4E5C4B] mb-3">Your intention</h3>
              <p className="text-sm text-[#4E5C4B]/75 leading-relaxed">
                Take things one step at a time and notice what feels meaningful.
              </p>
            </div>

            <div className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-serif text-lg text-[#4E5C4B] mb-4">Recent progress</h3>
              <ul className="space-y-3 text-sm text-[#4E5C4B]/75">
                <li className="flex items-start gap-2">
                  <span className="text-[#ABBFA1] mt-0.5">•</span>
                  <span>Completed a short reflection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ABBFA1] mt-0.5">•</span>
                  <span>Tried a 10-minute outdoor walk</span>
                </li>
              </ul>
              <Link
                href="/progress"
                className="inline-block mt-5 text-sm text-[#4E5C4B] hover:underline underline-offset-4"
              >
                View all →
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}