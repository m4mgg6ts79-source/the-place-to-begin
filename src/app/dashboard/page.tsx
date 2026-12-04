import Nav from "@/components/Nav";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <Nav />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-medium mb-2">Welcome back</h1>
          <p className="text-lg text-[#5A5A5A]">One small step is enough for today.</p>
        </div>

        {/* Today’s invitation */}
        <div className="bg-white p-8 rounded-3xl border border-[#E5D9C5] mb-10">
          <p className="text-sm text-[#C57B57] font-medium mb-2">Today’s invitation</p>
          <h2 className="text-2xl font-medium mb-4">What’s one thing that felt good recently?</h2>
          <p className="text-[#5A5A5A] mb-6">It doesn’t have to be big. Just notice it.</p>
          <Link href="/reflect" className="inline-block bg-[#4E5C4B] text-white px-6 py-3 rounded-full text-sm">
            Reflect on this
          </Link>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/reflect" className="block p-7 bg-white rounded-3xl border border-[#E5D9C5] hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-medium mb-2">Reflect</h3>
            <p className="text-[#5A5A5A] text-sm">Guided prompts to help you pause.</p>
          </Link>

          <Link href="/activities" className="block p-7 bg-white rounded-3xl border border-[#E5D9C5] hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-medium mb-2">Activities</h3>
            <p className="text-[#5A5A5A] text-sm">Small things you can try.</p>
          </Link>

          <Link href="/community" className="block p-7 bg-white rounded-3xl border border-[#E5D9C5] hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-medium mb-2">Community</h3>
            <p className="text-[#5A5A5A] text-sm">Share and encourage one another.</p>
          </Link>

          <Link href="/progress" className="block p-7 bg-white rounded-3xl border border-[#E5D9C5] hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-medium mb-2">Progress</h3>
            <p className="text-[#5A5A5A] text-sm">A quiet record of your steps.</p>
          </Link>

          <Link href="/profile" className="block p-7 bg-white rounded-3xl border border-[#E5D9C5] hover:shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-xl font-medium mb-2">Profile</h3>
            <p className="text-[#5A5A5A] text-sm">Your space and preferences.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}