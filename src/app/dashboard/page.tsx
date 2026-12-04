"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

const sections = [
  { title: "Discover yourself", href: "/reflect", description: "Reflect and understand what matters to you." },
  { title: "Build connections", href: "/community", description: "Share and support others on their journey." },
  { title: "Find experiences", href: "/activities", description: "Try small new things that bring you alive." },
  { title: "Explore your ambitions", href: "/explore", description: "Think about direction and next steps." },
  { title: "Reconnect with the world", href: "/progress", description: "Notice the small steps you’re already taking." },
  { title: "Look after yourself", href: "/how-it-works", description: "Gentle reminders to care for you." },
];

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
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-[#4E5C4B] mb-2">Your dashboard</h1>
      <p className="text-[#4E5C4B]/80 mb-10">
        You don’t have to have it all figured out. Pick somewhere to start.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="block p-6 bg-[#F7F1E9] border border-[#EBDCC4] rounded-xl transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-[#C57B57]"
          >
            <h2 className="text-xl font-semibold text-[#4E5C4B] underline-offset-4 transition-all hover:underline">
              {section.title}
            </h2>
            <p className="mt-2 text-[#4E5C4B]/80">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}