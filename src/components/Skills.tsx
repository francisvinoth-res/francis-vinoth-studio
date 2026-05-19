const skills = [
  { name: "HTML", level: 95, cat: "Code" },
  { name: "CSS", level: 92, cat: "Code" },
  { name: "JavaScript", level: 88, cat: "Code" },
  { name: "Flutter", level: 82, cat: "Code" },
  { name: "Firebase", level: 78, cat: "Code" },
  { name: "UI / UX Design", level: 90, cat: "Design" },
  { name: "Video Editing", level: 93, cat: "Creative" },
  { name: "Photoshop", level: 85, cat: "Design" },
  { name: "Canva", level: 95, cat: "Design" },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">02 — Skills</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            Tools of the <span className="text-neon-gradient">trade.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className="group glass rounded-2xl p-6 hover-glow relative overflow-hidden"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon/0 to-electric/0 group-hover:from-neon/10 group-hover:to-electric/10 transition-all duration-500" />
              <div className="relative">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{s.cat}</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-neon to-electric transition-all duration-1000 ease-out group-hover:shadow-[0_0_12px_var(--neon)]"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
                <div className="flex justify-end mt-2">
                  <span className="font-mono text-xs text-neon">{s.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
