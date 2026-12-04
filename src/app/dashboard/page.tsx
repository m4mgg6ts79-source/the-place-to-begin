import Nav from "@/components/Nav";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-medium mb-4">Welcome back</h1>
        <p className="text-lg text-[#5A5A5A] mb-10">Your next small step is waiting.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/reflect" className="block p-6 bg-white rounded-2xl border border-[#E5D9C5] hover:shadow-md transition">
            <h2 className="text-xl font-medium mb-2">Reflect</h2>
            <p className="text-[#5A5A5A]">Guided reflections to help you pause and notice.</p>
          </Link>

          <Link href="/activities" className="block p-6 bg-white rounded-2xl border border-[#E5D9C5] hover:shadow-md transition">
            <h2 className="text-xl font-medium mb-2">Activities</h2>
            <p className="text-[#5A5A5A]">Small things you can try.</p>
          </Link>

          <Link href="/community" className="block p-6 bg-white rounded-2xl border border-[#E5D9C5] hover:shadow-md transition">
            <h2 className="text-xl font-medium mb-2">Community</h2>
            <p className="text-[#5A5A5A]">Share experiences and encourage one another.</p>
          </Link>

          <Link href="/progress" className="block p-6 bg-white rounded-2xl border border-[#E5D9C5] hover:shadow-md transition">
            <h2 className="text-xl font-medium mb-2">Progress</h2>
            <p className="text-[#5A5A5A]">A quiet record of your steps.</p>
          </Link>

          <Link href="/profile" className="block p-6 bg-white rounded-2xl border border-[#E5D9C5] hover:shadow-md transition">
            <h2 className="text-xl font-medium mb-2">Profile</h2>
            <p className="text-[#5A5A5A]">Your account and preferences.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}