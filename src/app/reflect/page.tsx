import Link from "next/link";

const prompts = [
  {
    pillar: "Discover yourself",
    question: "What is one value that feels especially important to you right now?",
  },
  {
    pillar: "Build connections",
    question: "Who in your life helps you feel more like yourself?",
  },
  {
    pillar: "Find experiences",
    question: "When was the last time you felt fully alive? What were you doing?",
  },
  {
    pillar: "Explore your ambitions",
    question: "If you could spend more time on one thing, what would it be?",
  },
  {
    pillar: "Reconnect with the world",
    question: "Where do you feel most at peace outdoors?",
  },
  {
    pillar: "Look after yourself",
    question: "What is one small way you could be kinder to yourself this week?",
  },
];

export default function ReflectPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight text-[#4E5C4B]">
            The Place to Begin
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/dashboard" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Dashboard
            </Link>
            <Link href="/reflect" className="text-[#4E5C4B] font-medium underline underline-offset-4">
              Reflect
            </Link>
            <Link href="/activities" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Activities
            </Link>
            <Link href="/community" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Community
            </Link>
            <Link href="/progress" className="text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Progress
            </Link>
          </nav>
          <div className="relative group">
            <button className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] hover:underline underline-offset-4 transition-all duration-200">
              Menu
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 border border-[#EBDCC4] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-30 py-2">
              <Link href="/dashboard" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Dashboard</Link>
              <Link href="/reflect" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Reflect</Link>
              <Link href="/activities" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Activities</Link>
              <Link href="/community" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Community</Link>
              <Link href="/progress" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Progress</Link>
              <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-[#F7F1E9] transition-colors">Profile</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="max-w-2xl mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4E5C4B] tracking-tight mb-3">
            Reflect
          </h1>
          <p className="text-[#4E5C4B]/70 text-lg leading-relaxed">
            Gentle prompts to help you notice what matters. Everything you write is private by default.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prompts.map((item) => (
            <div
              key={item.question}
              className="bg-white/50 border border-[#EBDCC4] rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <p className="text-xs uppercase tracking-widest text-[#ABBFA1] font-medium mb-3">
                {item.pillar}
              </p>
              <h2 className="font-serif text-xl text-[#4E5C4B] leading-snug mb-5">
                {item.question}
              </h2>
              <Link
                href={`/reflect/write?q=${encodeURIComponent(item.question)}&pillar=${encodeURIComponent(item.pillar)}`}
                className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B] inline-flex items-center gap-1.5 transition-colors"
              >
                Write a response
                <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}