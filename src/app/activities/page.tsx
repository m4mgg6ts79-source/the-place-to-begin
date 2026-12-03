import Link from "next/link";

const activities = [
  { title: "Take a short walk", pillar: "Reconnect with the world" },
  { title: "Message someone you care about", pillar: "Build connections" },
  { title: "Write down three things you value", pillar: "Discover yourself" },
  { title: "Spend 10 minutes outside", pillar: "Look after yourself" },
];

export default function Activities() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/dashboard" className="text-xl font-medium">The Place to Begin</Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-medium mb-6">Small activities</h1>
        <p className="text-[#5A5A5A] mb-8">Simple things you can try.</p>

        <div className="space-y-4">
          {activities.map((a) => (
            <div key={a.title} className="bg-white p-5 rounded-xl border border-[#E5D9C5] flex justify-between items-center">
              <div>
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-[#5A5A5A]">{a.pillar}</p>
              </div>
              <button className="text-sm border border-[#4E5C4B] px-4 py-1 rounded-full">
                Done
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}