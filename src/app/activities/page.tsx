import Link from "next/link";
import Nav from "@/components/Nav";

export default function Activities() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link href="/dashboard" className="text-sm mb-6 inline-block">← Back to Dashboard</Link>
        <h1 className="text-3xl font-medium mb-4">Activities</h1>
        <p className="text-lg text-[#5A5A5A] mb-8">Small things you can try when you feel ready.</p>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h2 className="text-xl font-medium mb-2">Take a short walk</h2>
            <p className="text-[#5A5A5A]">Even ten minutes outside can help.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h2 className="text-xl font-medium mb-2">Notice five things</h2>
            <p className="text-[#5A5A5A]">Look around and name five things you can see.</p>
          </div>
        </div>
      </div>
    </div>
  );
}