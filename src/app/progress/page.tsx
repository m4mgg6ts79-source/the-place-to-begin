import Link from "next/link";

const entries = [
  {
    date: "Today",
    type: "Reflection",
    title: "What made me feel more like myself this week",
  },
  {
    date: "Yesterday",
    type: "Activity",
    title: "Phone-free morning walk",
  },
  {
    date: "3 days ago",
    type: "Reflection",
    title: "Three things I’m grateful for",
  },
  {
    date: "5 days ago",
    type: "Activity",
    title: "Reached out to an old friend",
  },
  {
    date: "1 week ago",
    type: "Reflection",
    title: "What does ‘enough’ look like for me?",
  },
];

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-[#4E5C4B]/80">
            <Link href="/dashboard" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Dashboard</Link>
            <Link href="/reflect" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Activities</Link>
            <Link href="/community" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="font-medium drop-shadow-[0_1px_1px_rgba(78,92,75,0.25)]">Progress</Link>
          </nav>
          <Link href="/dashboard" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
            ← Back
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <div className="mb-12">
          <h1 className="text-3xl font-serif mb-3">Progress</h1>
          <p className="text-[#4E5C4B]/70 leading-relaxed">
            A gentle record of the steps you’ve taken. No scores, no streaks — just continuity.
          </p>
        </div>

        <div className="space-y-0">
          {entries.map((entry, i) => (
            <div key={i} className="grid grid-cols-[100px_1fr] gap-6 py-5 border-b border-[#EBDCC4]/60 last:border-0">
              <div className="text-sm text-[#4E5C4B]/60 pt-1">{entry.date}</div>
              <div>
                <span className="inline-block text-xs text-[#ABBFA1] bg-[#ABBFA1]/15 px-2.5 py-0.5 rounded-full mb-2">
                  {entry.type}
                </span>
                <p className="font-medium">{entry.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-[#EBDCC4]/40 text-center">
          <p className="text-[#4E5C4B]/70 text-sm mb-1">You’re showing up.</p>
          <p className="font-medium">That matters.</p>
        </div>
      </main>
    </div>
  );
}