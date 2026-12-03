import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="text-xl font-medium">
          The Place to Begin
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-medium mb-6">Why The Place to Begin exists</h1>
        <p className="text-lg leading-relaxed mb-6">
          We believe life should be about more than just getting through the week.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          It’s easy to become caught up in routines, responsibilities and expectations. 
          Sometimes we lose sight of what makes us happy, what we’re interested in and what we actually want from life.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          The Place to Begin was created around a simple idea: everyone deserves the opportunity to find their own sense of purpose and direction, whatever their age, background or circumstances.
        </p>
        <p className="text-lg leading-relaxed">
          You don’t need to have life figured out. You just need somewhere to start.
        </p>
      </main>
    </div>
  );
}