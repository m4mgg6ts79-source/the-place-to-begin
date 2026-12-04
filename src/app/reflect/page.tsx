import Link from "next/link";
import Nav from "@/components/Nav";

export default function Reflect() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link href="/dashboard" className="text-sm mb-6 inline-block">← Back to Dashboard</Link>
        <h1 className="text-3xl font-medium mb-4">Reflect</h1>
        <p className="text-lg text-[#5A5A5A] mb-8">Take a few quiet minutes to notice what’s here right now.</p>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h2 className="text-xl font-medium mb-2">Today’s prompt</h2>
            <p className="text-[#5A5A5A]">What’s one small thing that felt good today?</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h2 className="text-xl font-medium mb-2">Write freely</h2>
            <p className="text-[#5A5A5A]">A simple space for your thoughts will go here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}