import Link from "next/link";
import Nav from "@/components/Nav";

export default function Community() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link href="/dashboard" className="text-sm mb-6 inline-block">← Back to Dashboard</Link>
        <h1 className="text-3xl font-medium mb-4">Community</h1>
        <p className="text-lg text-[#5A5A5A] mb-8">A quiet place to share and encourage one another.</p>

        <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
          <p className="text-[#5A5A5A]">Posts from others will appear here soon.</p>
        </div>
      </div>
    </div>
  );
}