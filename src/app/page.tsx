import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between border-b border-[#E5D9C5]/50">
        <Link href="/" className="text-xl font-medium tracking-tight">
          The Place to Begin
        </Link>
        <nav className="flex flex-wrap gap-5 text-sm">
          <Link href="/about" className="hover:text-[#3D4A3A]">About</Link>
          <Link href="/explore" className="hover:text-[#3D4A3A]">Explore</Link>
          <Link href="/how-it-works" className="hover:text-[#3D4A3A]">How it works</Link>
          <Link href="/login" className="hover:text-[#3D4A3A]">Log in</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-medium leading-tight mb-6">
          You don’t have to have life figured out.
        </h1>
        <p className="text-xl md:text-2xl text-[#5C5C5C] mb-10 max-w-2xl mx-auto leading-relaxed">
          You just need somewhere to start.
        </p>
        <Link
          href="/signup"
          className="inline-block bg-[#4E5C4B] text-white px-8 py-4 rounded-full text-lg hover:bg-[#3D4A3A] transition"
        >
          Begin your journey
        </Link>
      </main>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h3 className="font-medium mb-2">Discover yourself</h3>
            <p className="text-sm text-[#5C5C5C]">Understand your values, interests and strengths.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h3 className="font-medium mb-2">Find experiences</h3>
            <p className="text-sm text-[#5C5C5C]">Try new things and discover what makes you feel alive.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
            <h3 className="font-medium mb-2">Look after yourself</h3>
            <p className="text-sm text-[#5C5C5C]">Make space for your physical and emotional wellbeing.</p>
          </div>
        </div>
      </section>
    </div>
  );
}