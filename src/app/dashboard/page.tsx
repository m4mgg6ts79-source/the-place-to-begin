import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="border-b border-[#EBDCC4]/60 bg-[#F7F1E9]/90 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-serif text-xl tracking-tight">
            The Place to Begin
          </Link>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-[#4E5C4B]/80">
            <Link href="/dashboard" className="font-medium drop-shadow-[0_1px_1px_rgba(78,92,75,0.25)]">Dashboard</Link>
            <Link href="/reflect" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Reflect</Link>
            <Link href="/activities" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Activities</Link>
            <Link href="/community" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Community</Link>
            <Link href="/progress" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/profile" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
            Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-serif mb-1">
            Welcome back
          </h1>
          <p className="text-[#4E5C4B]/70">Here’s a gentle place to begin today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div className="space-y-6">
            <div className="bg-white/60 border border-[#EBDCC4] rounded-3xl p-6">
              <p className="text-sm text-[#ABBFA1] font-medium mb-2 tracking-wide">
                Today’s invitation
              </p>
              <h2 className="text-xl font-serif mb-3 leading-snug">
                What is one small thing that made you feel more like yourself this week?
              </h2>
              <p className="text-[#4E5C4B]/70 text-sm mb-6 leading-relaxed">
                Take a few quiet minutes to notice. There’s no right answer — just an honest one.
              </p>
              <Link 
                href="/reflect/write?q=What%20is%20one%20small%20thing%20that%20made%20you%20feel%20more%20like%20yourself%20this%20week%3F&pillar=Today%E2%80%99s%20invitation" 
                className="inline-flex bg-[#4E5C4B] text-[#F7F1E9] rounded-full px-5 py-2 text-sm font-medium hover:opacity-95 transition"
              >
                Reflect on this
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/reflect"
                className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 text-center hover:border-[#4E5C4B]/30 transition"
              >
                <p className="font-medium mb-1">Reflect</p>
                <p className="text-xs text-[#4E5C4B]/60">Guided prompts</p>
              </Link>
              <Link
                href="/activities"
                className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 text-center hover:border-[#4E5C4B]/30 transition"
              >
                <p className="font-medium mb-1">Activities</p>
                <p className="text-xs text-[#4E5C4B]/60">Small steps</p>
              </Link>
              <Link
                href="/community"
                className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6 text-center hover:border-[#4E5C4B]/30 transition"
              >
                <p className="font-medium mb-1">Community</p>
                <p className="text-xs text-[#4E5C4B]/60">Share & encourage</p>
              </Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-medium mb-3">Your intention</h3>
              <p className="text-sm text-[#4E5C4B]/70 leading-relaxed">
                Take things one step at a time and notice what feels meaningful.
              </p>
            </div>

            <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-medium mb-3">Recent progress</h3>
              <ul className="space-y-3 text-sm text-[#4E5C4B]/70">
                <li className="flex items-start gap-2">
                  <span className="text-[#ABBFA1] mt-0.5">•</span>
                  <span>Completed a short reflection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ABBFA1] mt-0.5">•</span>
                  <span>Tried a 10-minute outdoor walk</span>
                </li>
              </ul>
              <Link
                href="/progress"
                className="inline-block mt-4 text-sm hover:underline"
              >
                View all →
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}