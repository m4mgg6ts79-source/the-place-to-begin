import Link from "next/link";
import Nav from "@/components/Nav";

export default function Activities() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link href="/dashboard" className="text-sm mb-6 inline-block">← Back to Dashboard</Link>
        <h1 className="text-3xl font-medium mb-6">Activities</h1>
        <p className="text-lg text-[#5A5A5A]">Small things you can try will appear here.</p>
      </div>
    </div>
  );
}