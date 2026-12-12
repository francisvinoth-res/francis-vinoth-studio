import { Github } from "lucide-react";
import { projects } from "@/data/site";

export function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
              03 — Projects
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
              Selected <span className="text-neon-gradient">work.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm">
            Software built with care — more projects are on the way.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group tilt-card glass rounded-2xl overflow-hidden hover-glow flex flex-col"
            >
              <div
                className={`relative h-44 overflow-hidden ${
                  p.image && p.imageFit === "contain"
                    ? "bg-white"
                    : "bg-gradient-to-br from-neon/30 to-electric/20"
                }`}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} — ${p.tagline ?? "project"}`}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full ${
                      p.imageFit === "contain"
                        ? "object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                        : "object-cover"
                    }`}
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display text-5xl font-bold text-foreground/15">
                        0{i + 1}
                      </span>
                    </div>
                  </>
                )}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon" /> Featured
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold group-hover:text-neon transition-colors">
                  {p.title}
                </h3>
                {p.tagline && <p className="font-mono text-xs text-neon mt-1 mb-3">{p.tagline}</p>}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-neon transition-colors"
                >
                  <Github className="w-4 h-4" /> View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
