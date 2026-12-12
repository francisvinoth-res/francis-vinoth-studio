import { useEffect, useRef, useState } from "react";
import { Sparkles, Code2, Film, Palette } from "lucide-react";
import profilePic from "../assets/profile.webp";
import { certificates, projects, skills } from "@/data/site";

function Counter({ end, label, suffix = "+" }: { end: number; label: string; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1800;
          const start = performance.now();
          const step = (t: number) => {
            const p = Math.min((t - start) / dur, 1);
            setVal(Math.floor(end * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center hover-glow">
      <div className="font-display text-4xl md:text-5xl font-bold text-neon-gradient">
        {val}
        {suffix}
      </div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{label}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">01 — About</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            The mind behind <span className="text-neon-gradient">the craft.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-neon/30 to-electric/30 rounded-3xl blur-2xl" />
              <div className="relative aspect-[4/5] rounded-3xl glass-strong overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-neon/10 via-transparent to-electric/10 z-0" />
                <img
                  src={profilePic}
                  alt="Francis Vinoth"
                  className="absolute inset-0 w-full h-full object-cover z-10"
                />
                <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center gap-2 z-20">
                  <Sparkles className="w-4 h-4 text-neon" />
                  <span className="text-xs font-mono">software.developer</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <p className="text-lg text-foreground/90 leading-relaxed">
              I'm <span className="text-neon font-medium">Francis Vinoth</span> — a software
              developer and MCA student at SRM Institute of Science and Technology, with a creative
              side in video editing and event coordination.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I build software with Python, Java and MySQL, and I care about how it feels to use.
              Alongside development I edit videos in Premiere Pro and lead and coordinate college
              events, which taught me to ship on deadlines, work with people, and tell a clear
              story.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { Icon: Code2, label: "Software Development" },
                { Icon: Film, label: "Video Editing" },
                { Icon: Palette, label: "Event Coordination" },
                { Icon: Sparkles, label: "Leadership" },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground"
                >
                  <Icon className="w-3 h-3 text-neon" />
                  {label}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <Counter end={projects.length} suffix="" label="Projects" />
              <Counter end={skills.technical.length} suffix="" label="Tech Skills" />
              <Counter end={certificates.length} suffix="" label="Certificates Won" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
