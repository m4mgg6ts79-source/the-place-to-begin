import Link from "next/link";

const posts = [
  {
    name: "Sam",
    time: "2 hours ago",
    content: "Took a short walk without my phone this morning. It felt surprisingly good to just notice the trees.",
    pillar: "Reconnect with the world",
  },
  {
    name: "Jordan",
    time: "Yesterday",
    content: "I’ve been thinking about what ‘enough’ looks like for me. Still figuring it out, but it feels important.",
    pillar: "Explore your ambitions",
  },
  {
    name: "Alex",
    time: "2 days ago",
    content: "Had a really honest conversation with a friend. Reminded me how much lighter things feel when we stop pretending.",
    pillar: "Build connections",
  },
  {
    name: "Riley",
    time: "3 days ago",
    content: "Tried writing down three things I’m grateful for before bed. Small, but it’s becoming a nice ritual.",
    pillar: "Look after yourself",
  },
];

export default function CommunityPage() {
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
            <Link href="/community" className="text-base font-medium underline underline-offset-4">Community</Link>
            <Link href="/progress" className="hover:text-[#4E5C4B] hover:underline underline-offset-4">Progress</Link>
          </nav>
          <Link href="/dashboard" className="text-sm text-[#4E5C4B]/80 hover:text-[#4E5C4B]">
            ← Back
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-serif mb-2">Community</h1>
            <p className="text-[#4E5C4B]/70 max-w-md">
              A supportive space to share small steps and encourage one another. Kindness only.
            </p>
          </div>
        </div>

        <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-4 mb-8 max-w-2xl">
          <textarea
            placeholder="What's on your mind?"
            className="w-full bg-transparent text-sm text-[#4E5C4B] placeholder:text-[#4E5C4B]/40 resize-none focus:outline-none"
            rows={2}
          />
          <div className="flex justify-end mt-2">
            <button className="bg-[#4E5C4B] text-[#F7F1E9] rounded-full px-4 py-1.5 text-sm">
              Share
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
          <div className="space-y-5">
            {posts.map((post, i) => (
              <article key={i} className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#ABBFA1]/30 flex items-center justify-center text-sm font-medium">
                    {post.name[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{post.name}</p>
                    <p className="text-xs text-[#4E5C4B]/60">{post.time}</p>
                  </div>
                </div>
                <p className="text-[15px] leading-relaxed mb-4">
                  {post.content}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#ABBFA1] bg-[#ABBFA1]/15 px-2.5 py-1 rounded-full">
                    {post.pillar}
                  </span>
                  <button className="text-sm text-[#4E5C4B]/60 hover:text-[#4E5C4B]">
                    Encourage
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-5">
            <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-medium mb-3">Community guidelines</h3>
              <ul className="space-y-2.5 text-sm text-[#4E5C4B]/70">
                <li>Be kind and respectful</li>
                <li>Share only what feels right</li>
                <li>No advice-giving unless asked</li>
                <li>Celebrate small steps</li>
              </ul>
            </div>

            <div className="bg-white/60 border border-[#EBDCC4] rounded-2xl p-6">
              <h3 className="font-medium mb-3">Why this space exists</h3>
              <p className="text-sm text-[#4E5C4B]/70 leading-relaxed">
                Finding your way is easier when you don’t feel you have to do it alone.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}