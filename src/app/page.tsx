import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-medium">
          The Place to Begin
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/how-it-works" className="hover:underline">How it works</Link>
          <Link href="/login" className="border border-[#4E5C4B] px-4 py-2 rounded-full">
            Log in
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="text-5xl sm:text-6xl font-medium leading-tight mb-6">
          You don’t have to have<br />life figured out.
        </h1>
        <p className="text-xl text-[#5A5A5A] max-w-2xl mx-auto mb-10">
          You just need a place to start.
        </p>
        <Link href="/signup" className="inline-block bg-[#4E5C4B] text-white px-8 py-4 rounded-full text-lg">
          Begin your journey
        </Link>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-[#E5D9C5] hover:shadow-lg transition">
            <h3 className="text-2xl font-medium mb-3">Discover yourself</h3>
            <p className="text-[#5A5A5A]">Get clearer on what matters to you and what you want from life.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-[#E5D9C5] hover:shadow-lg transition">
            <h3 className="text-2xl font-medium mb-3">Explore possibilities</h3>
            <p className="text-[#5A5A5A]">Try new ways of looking after yourself and managing everyday life.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-[#E5D9C5] hover:shadow-lg transition">
            <h3 className="text-2xl font-medium mb-3">Find your direction</h3>
            <p className="text-[#5A5A5A]">Build a clearer sense of purpose and what feels meaningful to you.</p>
          </div>
        </div>
      </section>

      {/* Bottom invitation */}
      <section className="bg-[#EBDCC4]/40 py-20 text-center">
        <h2 className="text-3xl font-medium mb-4">Be more present in your own life.</h2>
        <p className="text-lg text-[#5A5A5A] max-w-xl mx-auto mb-8">
          Find direction, look after yourself, and create a life that feels more like yours.
        </p>
        <Link href="/signup" className="inline-block bg-[#4E5C4B] text-white px-8 py-4 rounded-full">
          Start where you are
        </Link>
      </section>
    </div>
  );
}