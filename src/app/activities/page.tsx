import Link from "next/link";

const activities = [
  {
    title: "Take a phone-free walk",
    time: "10–20 min",
    pillar: "Reconnect with the world",
    desc: "Step outside and leave your phone behind. Notice what you see, hear and feel.",
  },
  {
    title: "Write three good things",
    time: "5 min",
    pillar: "Look after yourself",
    desc: "At the end of the day, write down three things that went well or felt meaningful.",
  },
  {
    title: "Reach out to someone",
    time: "5–10 min",
    pillar: "Build connections",
    desc: "Send a short message to someone you appreciate. No need for a long conversation.",
  },
  {
    title: "Try something new",
    time: "15–30 min",
    pillar: "Find experiences",
    desc: "Do one small thing you’ve been curious about but haven’t tried yet.",
  },
  {
    title: "Name your values",
    time: "10 min",
    pillar: "Discover yourself",
    desc: "Write down 3–5 words that feel important to how you want to live.",
  },
  {
    title: "One intentional choice",
    time: "Ongoing",
    pillar: "Explore your ambitions",
    desc: "Choose one small action today that moves you toward something you care about.",
  },
];

export default function ActivitiesPage() {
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
            <Link href="/activities" className="font-medium drop-shadow-[0_1px_1px_rgba(78,92,75,0.25)]">Activities</Link>
            <Link href="/community" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/dashboard" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
            ← Back
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="max-w-2xl mb-12">
          <h1 className="text-3xl font-serif mb-3">Activities</h1>
          <p className="text-[#4E5C4B]/70 leading-relaxed">
            Small, doable steps. Choose one that feels right today — there’s no pressure to do them all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((item) => (
            <div
              key={item.title}
              className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 hover:border-[#4E5C4B]/30 transition"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="font-medium text-lg leading-snug">
                  {item.title}
                </h2>
                <span className="text-xs text-[#4E5C4B]/60 whitespace-nowrap bg-[#EBDCC4]/50 px-2.5 py-1 rounded-full">
                  {item.time}
                </span>
              </div>
              <p className="text-sm text-[#4E5C4B]/70 leading-relaxed mb-5">
                {item.desc}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#ABBFA1] bg-[#ABBFA1]/15 px-2.5 py-1 rounded-full">
                  {item.pillar}
                </span>
                <button className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
                  Mark as done
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}