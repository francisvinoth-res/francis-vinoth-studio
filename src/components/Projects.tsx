import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Aurora — Event Platform",
    desc: "End-to-end event management web app with real-time RSVP, ticketing, and a cinematic landing experience.",
    stack: ["Flutter", "Firebase", "Figma"],
    accent: "from-neon/30 to-transparent",
  },
  {
    title: "Pulse — Music Discovery",
    desc: "AI-curated music discovery interface with immersive cover art, waveform previews, and mood filters.",
    stack: ["React", "Node", "Tailwind"],
    accent: "from-electric/30 to-transparent",
  },
  {
    title: "Frame — Editor Portfolio",
    desc: "Cinematic showreel platform for video editors with scroll-synced previews and parallax storytelling.",
    stack: ["HTML", "GSAP", "CSS"],
    accent: "from-neon/30 to-electric/30",
  },
  {
    title: "Brand System — Stellaris Fest",
    desc: "Complete identity, motion logo, posters, invitations, and digital assets for a college tech-cultural fest.",
    stack: ["Photoshop", "Illustrator", "After Effects"],
    accent: "from-electric/30 to-transparent",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">03 — Projects</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
              Selected <span className="text-neon-gradient">work.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm">
            A blend of engineering and storytelling — shipped, scaled, and crafted with intent.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <article key={p.title} className="group tilt-card glass rounded-3xl overflow-hidden hover-glow">
              <div className={`relative h-56 bg-gradient-to-br ${p.accent} overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-7xl font-bold text-foreground/15">0{i + 1}</span>
                </div>
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon" /> Featured
                </div>
              </div>

              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold mb-2 group-hover:text-neon transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.stack.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a href="#" className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-neon transition-colors">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <span className="w-px h-4 bg-border" />
                  <a href="#" className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-neon transition-colors">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
