import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-medium">The Place to Begin</Link>
        <Link href="/profile" className="text-sm hover:underline">Profile</Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-2">Welcome back</h1>
        <p className="text-[#5A5A5A] mb-8">Here’s a gentle next step for today.</p>

        <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5] mb-6">
          <h2 className="text-xl font-medium mb-2">Today’s invitation</h2>
          <p className="text-[#5A5A5A]">Take five quiet minutes to notice how you’re feeling right now.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Link href="/reflect" className="bg-white p-5 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B]">
            Reflect
          </Link>
          <Link href="/activities" className="bg-white p-5 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B]">
            Activities
          </Link>
          <Link href="/community" className="bg-white p-5 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B]">
            Community
          </Link>
          <Link href="/progress" className="bg-white p-5 rounded-xl border border-[#E5D9C5] hover:border-[#4E5C4B]">
            Progress
          </Link>
        </div>
      </main>
    </div>
  );
}