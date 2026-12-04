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
    <div className="min-h-screen bg-cream">
      <header className="border-b border-border/40 bg-cream/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-olive font-medium text-lg">
            The Place to Begin
          </Link>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-muted">
            <Link href="/dashboard" className="hover:text-olive transition-colors">Dashboard</Link>
            <Link href="/reflect" className="text-olive font-medium">Reflect</Link>
            <Link href="/activities" className="hover:text-olive transition-colors">Activities</Link>
            <Link href="/community" className="hover:text-olive transition-colors">Community</Link>
            <Link href="/progress" className="hover:text-olive transition-colors">Progress</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-sm text-olive font-medium hover:underline underline-offset-4">
              Menu
            </button>
            <Link href="/dashboard" className="text-sm text-muted hover:text-olive">
              ← Back
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="max-w-2xl mb-12">
          <h1 className="text-3xl text-olive font-medium mb-3">Reflect</h1>
          <p className="text-muted leading-relaxed">
            Gentle prompts to help you notice what matters. Everything you write is private by default.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prompts.map((item) => (
            <div
              key={item.question}
              className="card group hover:border-sage/50 transition-all duration-200 hover:-translate-y-0.5"
            >
              <p className="text-xs text-sage font-medium tracking-wide mb-3 uppercase">
                {item.pillar}
              </p>
              <h2 className="text-olive font-medium text-lg mb-5 leading-snug">
                {item.question}
              </h2>
              <button className="text-sm text-olive/80 group-hover:text-olive inline-flex items-center gap-1.5 transition-colors">
                Write a response
                <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}