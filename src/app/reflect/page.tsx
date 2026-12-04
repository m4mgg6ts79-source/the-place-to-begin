import Link from "next/link";

const pillars = [
  {
    name: "Discover yourself",
    desc: "Understand your values, interests and strengths.",
  },
  {
    name: "Build connections",
    desc: "Strengthen relationships and feel part of something.",
  },
  {
    name: "Find experiences",
    desc: "Try new things and discover what makes you feel alive.",
  },
  {
    name: "Explore your ambitions",
    desc: "Think about what you want and how you might move toward it.",
  },
  {
    name: "Reconnect with the world",
    desc: "Notice the world around you and feel more present in it.",
  },
  {
    name: "Look after yourself",
    desc: "Take care of your energy, health and peace of mind.",
  },
];

export default function ReflectPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">
              Dashboard
            </Link>
            <Link href="/reflect" className="text-base font-medium underline underline-offset-4">
              Reflect
            </Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">
              Activities
            </Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">
              Community
            </Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4">
              Progress
            </Link>
          </nav>
          <Link href="/dashboard" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
            ← Back
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="max-w-2xl mb-12">
          <h1 className="text-3xl font-serif mb-3">Reflect</h1>
          <p className="text-[#4E5C4B]/70 leading-relaxed">
            Short, guided prompts to help you notice what matters. Choose a pillar or start with today’s invitation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((pillar) => (
            <Link
              key={pillar.name}
              href={`/reflect/write?pillar=${encodeURIComponent(pillar.name)}`}
              className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 hover:border-[#4E5C4B]/30 transition block"
            >
              <h2 className="font-medium text-lg mb-2">{pillar.name}</h2>
              <p className="text-sm text-[#4E5C4B]/70 leading-relaxed">{pillar.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}