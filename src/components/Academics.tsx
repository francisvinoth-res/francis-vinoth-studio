import { GraduationCap, Award, BookOpen } from "lucide-react";

const items = [
  {
    year: "2023 — Present",
    title: "B.Tech in Information Technology",
    place: "St. Joseph's Institute of Technology",
    note: "Specializing in full-stack development & creative media. CGPA: 8.7/10",
    Icon: GraduationCap,
  },
  {
    year: "2021 — 2023",
    title: "Higher Secondary — Computer Science",
    place: "Don Bosco Higher Secondary School",
    note: "Top 5% of cohort. President — Creative Media Club.",
    Icon: BookOpen,
  },
  {
    year: "2024",
    title: "Recognition & Achievements",
    place: "National Level Hackathon & Design Awards",
    note: "Winner — UI/UX Track, Code-A-Thon. Best Editor — InterCollege Film Fest.",
    Icon: Award,
  },
];

export function Academics() {
  return (
    <section id="academics" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">04 — Academics</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            The <span className="text-neon-gradient">journey.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-neon/40 to-transparent" />

          {items.map((item, i) => (
            <div
              key={i}
              className={`relative mb-10 md:mb-16 flex flex-col md:flex-row md:items-center gap-6 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-neon pulse-glow ring-4 ring-background" />

              <div className="md:w-1/2 pl-16 md:pl-0 md:px-8">
                <div className="glass rounded-2xl p-6 hover-glow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center">
                      <item.Icon className="w-5 h-5 text-neon" />
                    </div>
                    <span className="font-mono text-xs text-neon">{item.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.place}</p>
                  <p className="text-sm text-foreground/80">{item.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
