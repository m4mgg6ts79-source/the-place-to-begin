import Link from "next/link";

export default function Community() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/dashboard" className="text-xl font-medium">The Place to Begin</Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-6">Community</h1>
        <p className="text-[#5A5A5A] mb-8">A supportive space. Share if you want.</p>

        <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5] mb-6">
          <textarea
            className="w-full h-24 border rounded-lg p-4"
            placeholder="Share a small win or reflection..."
          />
          <button className="mt-3 bg-[#4E5C4B] text-white px-6 py-2 rounded-lg">
            Share
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-[#E5D9C5]">
            <p className="text-sm text-[#5A5A5A] mb-1">Someone shared</p>
            <p>I finally took a walk after work instead of scrolling. It felt good.</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E5D9C5]">
            <p className="text-sm text-[#5A5A5A] mb-1">Someone shared</p>
            <p>Wrote down what I actually enjoy doing. More than I expected.</p>
          </div>
        </div>
      </main>
    </div>
  );
}