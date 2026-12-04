import Header from "@/components/Header";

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
      <Header active="progress" />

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