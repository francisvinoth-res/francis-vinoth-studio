import { useEffect, useState } from "react";
import { Github, Linkedin, Instagram, Youtube, ArrowDown, Download, FolderGit2 } from "lucide-react";

const roles = ["Creative Developer", "Video Editor", "Designer", "Brand Storyteller"];

export function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setTimeout(() => setDeleting(true), 1500);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDeleting(false);
            setRoleIdx((i) => (i + 1) % roles.length);
          }
        }
      },
      deleting ? 40 : 80,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid bg */}
      <div className="absolute inset-0 grid-bg drift opacity-60" />
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-neon/20 blur-[120px] float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-electric/20 blur-[120px] float" style={{ animationDelay: "2s" }} />

      {/* Light streaks */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent"
            style={{
              width: `${30 + Math.random() * 40}%`,
              top: `${10 + i * 12}%`,
              left: `${Math.random() * 30}%`,
              animation: `drift ${15 + i * 2}s linear infinite`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-neon pulse-glow" />
          <span className="text-muted-foreground">Available for collaborations</span>
        </div>

        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.95] mb-6">
          <span className="block text-foreground">FRANCIS</span>
          <span className="block text-neon-gradient">VINOTH</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground font-light mb-3 h-8">
          <span className="cursor-blink">{text}</span>
        </p>
        <p className="text-sm md:text-base text-muted-foreground/70 max-w-xl mx-auto mb-10">
          Crafting cinematic digital experiences at the intersection of code, design, and storytelling.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a href="#projects" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover-glow">
            <FolderGit2 className="w-4 h-4" />
            View Projects
            <span className="w-0 group-hover:w-4 transition-all overflow-hidden">→</span>
          </a>
          <a href="#resume" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-strong text-foreground font-medium hover:border-neon transition-colors">
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-3">
          {[
            { Icon: Github, href: "https://github.com" },
            { Icon: Linkedin, href: "https://linkedin.com" },
            { Icon: Instagram, href: "https://instagram.com" },
            { Icon: Youtube, href: "https://youtube.com" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-neon hover:border-neon hover:scale-110 transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-neon transition-colors">
        <ArrowDown className="w-5 h-5 float" />
      </a>
    </section>
  );
}
