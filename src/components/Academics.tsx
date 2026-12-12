import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { education } from "@/data/site";

export function Academics() {
  return (
    <section id="academics" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
            05 — Academics
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            The <span className="text-neon-gradient">journey.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-neon/40 to-transparent" />

          {education.map((item, i) => {
            const Icon = i === 0 ? BookOpen : GraduationCap;
            return (
              <div
                key={item.title}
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
                        <Icon className="w-5 h-5 text-neon" />
                      </div>
                      <span className="font-mono text-xs text-neon">{item.period}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                    {item.location && (
                      <p className="text-sm text-muted-foreground mb-2 inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {item.location}
                      </p>
                    )}
                    <p className="text-sm text-foreground/80 font-medium mt-1">{item.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
