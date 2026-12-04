import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Top nav */}
      <header className="border-b border-border/40 bg-cream/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-olive font-medium text-lg">
            The Place to Begin
          </Link>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-muted">
            <Link href="/dashboard" className="text-olive font-medium">Dashboard</Link>
            <Link href="/reflect" className="hover:text-olive transition-colors">Reflect</Link>
            <Link href="/activities" className="hover:text-olive transition-colors">Activities</Link>
            <Link href="/community" className="hover:text-olive transition-colors">Community</Link>
            <Link href="/progress" className="hover:text-olive transition-colors">Progress</Link>
            <Link href="/pricing" className="hover:text-olive transition-colors">Pricing</Link>
          </nav>
          <Link href="/profile" className="text-sm text-muted hover:text-olive">
            Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl text-olive font-medium mb-1">
            Welcome back
          </h1>
          <p className="text-muted">Here’s a gentle place to begin today.</p>
        </div>

        {/* Main grid: content + side panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          {/* Left column */}
          <div className="space-y-6">
            {/* Today’s invitation */}
            <div className="card border-sage/30">
              <p className="text-sm text-sage font-medium mb-2 tracking-wide">
                Today’s invitation
              </p>
              <h2 className="text-olive text-xl font-medium mb-3 leading-snug">
                What is one small thing that made you feel more like yourself this week?
              </h2>
              <p className="text-muted text-sm mb-6 leading-relaxed">
                Take a few quiet minutes to notice. There’s no right answer — just an honest one.
              </p>
              <Link 
                href="/reflect/write?q=What%20is%20one%20small%20thing%20that%20made%20you%20feel%20more%20like%20yourself%20this%20week%3F&pillar=Today%E2%80%99s%20invitation" 
                className="btn-primary text-sm inline-flex"
              >
                Reflect on this
              </Link>
            </div>

            {/* Quick actions grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/reflect"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-0.5"
              >
                <p className="text-olive font-medium mb-1">Reflect</p>
                <p className="text-xs text-muted">Guided prompts</p>
              </Link>
              <Link
                href="/activities"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-0.5"
              >
                <p className="text-olive font-medium mb-1">Activities</p>
                <p className="text-xs text-muted">Small steps</p>
              </Link>
              <Link
                href="/community"
                className="card text-center hover:border-sage/50 transition-all hover:-translate-y-0.5"
              >
                <p className="text-olive font-medium mb-1">Community</p>
                <p className="text-xs text-muted">Share & encourage</p>
              </Link>
            </div>
          </div>

          {/* Right side panel */}
          <aside className="space-y-5">
            <div className="card">
              <h3 className="text-olive font-medium mb-3">Your intention</h3>
              <p className="text-sm text-muted leading-relaxed">
                Take things one step at a time and notice what feels meaningful.
              </p>
            </div>

            <div className="card">
              <h3 className="text-olive font-medium mb-3">Recent progress</h3>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-0.5">•</span>
                  <span>Completed a short reflection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sage mt-0.5">•</span>
                  <span>Tried a 10-minute outdoor walk</span>
                </li>
              </ul>
              <Link
                href="/progress"
                className="inline-block mt-4 text-sm text-olive hover:underline"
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