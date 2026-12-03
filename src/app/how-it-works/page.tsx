import Link from "next/link";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="text-xl font-medium">← The Place to Begin</Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-medium mb-8">How it works</h1>
        <div className="space-y-6 text-lg">
          <p><strong>1. Create an account</strong> — It’s free and only takes a minute.</p>
          <p><strong>2. Choose where to begin</strong> — Explore the six areas or follow a gentle suggestion.</p>
          <p><strong>3. Reflect and take small steps</strong> — Short prompts and simple activities.</p>
          <p><strong>4. Share if you want</strong> — The community is supportive, never required.</p>
        </div>
        <p className="mt-10 text-[#5A5A5A]">There’s no race and no perfect pace. Just begin.</p>
      </main>
    </div>
  );
}