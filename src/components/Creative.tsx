import { Film, Image as ImageIcon, Mail, Megaphone, Camera, Sparkles } from "lucide-react";

const works = [
  { title: "Cinematic Reels", desc: "Short-form edits with sound design & motion grading.", Icon: Film, span: "md:col-span-2 md:row-span-2", grad: "from-neon/30 via-transparent to-electric/20" },
  { title: "Event Banners", desc: "Print + digital identity systems for festivals.", Icon: Megaphone, span: "", grad: "from-electric/30 to-transparent" },
  { title: "Invitations", desc: "Bespoke wedding & launch invitation suites.", Icon: Mail, span: "", grad: "from-neon/20 to-transparent" },
  { title: "Brand Identity", desc: "Logos, type systems, and complete guidelines.", Icon: Sparkles, span: "md:col-span-2", grad: "from-electric/20 via-neon/10 to-transparent" },
  { title: "Photography", desc: "Editorial + product visual storytelling.", Icon: Camera, span: "", grad: "from-neon/30 to-transparent" },
  { title: "Media Posters", desc: "Concept-led poster art for film & music.", Icon: ImageIcon, span: "", grad: "from-electric/30 to-transparent" },
];

export function Creative() {
  return (
    <section id="creative" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">06 — Beyond Code</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            Creative <span className="text-neon-gradient">universe.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 md:auto-rows-[200px] gap-5">
          {works.map((w) => (
            <div
              key={w.title}
              className={`group relative rounded-3xl glass overflow-hidden hover-glow ${w.span}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${w.grad} opacity-70 group-hover:opacity-100 transition-opacity`} />
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="relative h-full p-6 flex flex-col justify-between">
                <w.Icon className="w-7 h-7 text-neon group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="font-display text-xl font-semibold mb-1">{w.title}</h3>
                  <p className="text-xs text-muted-foreground">{w.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
