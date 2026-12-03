import Link from "next/link";

export default function Profile() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/dashboard" className="text-xl font-medium">The Place to Begin</Link>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-8">Profile</h1>

        <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5] space-y-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input type="text" className="w-full border rounded-lg px-4 py-2" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm mb-1">Intention</label>
            <input type="text" className="w-full border rounded-lg px-4 py-2" placeholder="What would you like to explore?" />
          </div>
          <button className="bg-[#4E5C4B] text-white px-6 py-2 rounded-lg">
            Save
          </button>
        </div>
      </main>
    </div>
  );
}