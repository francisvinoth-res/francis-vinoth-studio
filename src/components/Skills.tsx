import { Code2, Clapperboard } from "lucide-react";
import { skills } from "@/data/site";

const groups = [
  {
    title: "Technical Skills",
    caption: "What I build with",
    Icon: Code2,
    items: skills.technical,
  },
  {
    title: "Creative Skills",
    caption: "How I tell the story",
    Icon: Clapperboard,
    items: skills.creative,
  },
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

        <div className="grid md:grid-cols-2 gap-6">
          {groups.map(({ title, caption, Icon, items }) => (
            <div
              key={title}
              className="group glass rounded-3xl p-8 hover-glow relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon/0 to-electric/0 group-hover:from-neon/10 group-hover:to-electric/10 transition-all duration-500" />
              <div className="relative">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-neon" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{title}</h3>
                    <p className="font-mono text-xs text-muted-foreground">{caption}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {items.map((name) => (
                    <span
                      key={name}
                      className="px-4 py-2 rounded-full bg-secondary/70 border border-border text-sm text-foreground hover:border-neon hover:text-neon transition-colors"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
