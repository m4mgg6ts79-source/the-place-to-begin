import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-medium">
          The Place to Begin
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/explore" className="hover:underline">Explore</Link>
          <Link href="/how-it-works" className="hover:underline">How it works</Link>
          <Link href="/login" className="hover:underline">Log in</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-medium mb-6">
          You don’t have to have life figured out.
        </h1>
        <p className="text-xl md:text-2xl text-[#5A5A5A] mb-10 max-w-2xl mx-auto">
          You just need somewhere to start.
        </p>
        <Link
          href="/signup"
          className="inline-block bg-[#4E5C4B] text-white px-8 py-4 rounded-full text-lg hover:bg-[#3d4a3c] transition"
        >
          Begin your journey
        </Link>
      </main>
    </div>
  );
}