import Link from "next/link";

const pillars = [
  { title: "Discover yourself", desc: "Understand your values, interests and strengths." },
  { title: "Build connections", desc: "Strengthen relationships and feel part of something." },
  { title: "Find experiences", desc: "Try new things and discover what makes you feel alive." },
  { title: "Explore your ambitions", desc: "Think about what you want from work and life." },
  { title: "Reconnect with the world", desc: "Spend time in nature and find your place in it." },
  { title: "Look after yourself", desc: "Make space for your physical and emotional wellbeing." },
];

export default function Explore() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B]">
      <header className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="text-xl font-medium">← The Place to Begin</Link>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-medium mb-4">Explore what matters to you</h1>
        <p className="text-lg text-[#5A5A5A] mb-12 max-w-2xl">
          There’s more to life than going through the motions. Start wherever you feel drawn.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white p-6 rounded-2xl border border-[#E5D9C5]">
              <h2 className="text-xl font-medium mb-2">{p.title}</h2>
              <p className="text-[#5A5A5A]">{p.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}