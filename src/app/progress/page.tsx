import Link from "next/link";

export default function Progress() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/dashboard" className="text-xl font-medium">The Place to Begin</Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-6">Your progress</h1>
        <p className="text-[#5A5A5A] mb-8">A quiet record of the steps you’ve taken.</p>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-[#E5D9C5]">
            <p className="text-sm text-[#5A5A5A]">Today</p>
            <p>Saved a reflection</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E5D9C5]">
            <p className="text-sm text-[#5A5A5A]">Yesterday</p>
            <p>Completed: Take a short walk</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E5D9C5]">
            <p className="text-sm text-[#5A5A5A]">3 days ago</p>
            <p>Completed: Write down three things you value</p>
          </div>
        </div>
      </main>
    </div>
  );
}