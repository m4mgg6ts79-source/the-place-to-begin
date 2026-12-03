import Link from "next/link";

export default function Reflect() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/dashboard" className="text-xl font-medium">
          The Place to Begin
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-6">Reflect</h1>
        <p className="text-[#5A5A5A] mb-8">A quiet space for your thoughts.</p>

        <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
          <h2 className="text-xl mb-4">Today’s prompt</h2>
          <p className="mb-6">What felt meaningful to you recently, even in a small way?</p>
          <textarea
            className="w-full h-40 border rounded-lg p-4"
            placeholder="Write here..."
          />
          <button className="mt-4 bg-[#4E5C4B] text-white px-6 py-2 rounded-lg">
            Save reflection
          </button>
        </div>
      </main>
    </div>
  );
}