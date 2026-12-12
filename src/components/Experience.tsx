import { Briefcase, Users, MapPin, Clapperboard, Trophy } from "lucide-react";
import { experience, type Experience as ExperienceItem } from "@/data/site";

const icons: Record<ExperienceItem["kind"], typeof Briefcase> = {
  work: Briefcase,
  creative: Clapperboard,
  leadership: Users,
  award: Trophy,
};

export function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
            04 — Experience
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            Work, clubs &amp; <span className="text-neon-gradient">leadership.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {experience.map((item) => {
            const Icon = icons[item.kind];
            return (
              <article
                key={item.role}
                className="group glass rounded-2xl p-7 hover-glow relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon/0 to-electric/0 group-hover:from-neon/10 group-hover:to-electric/10 transition-all duration-500" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-neon/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-neon" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono ${
                        item.period === "Current"
                          ? "bg-neon/15 text-neon"
                          : item.kind === "award"
                            ? "bg-electric/15 text-electric"
                            : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold">{item.role}</h3>
                  <p className="text-sm text-foreground/80 mt-1">{item.org}</p>
                  <p className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" /> {item.location}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((p) => (
                      <li
                        key={p}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                      >
                        <span className="mt-2 w-1 h-1 shrink-0 rounded-full bg-neon" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
