import { Download, FileText, Eye } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="glass-strong rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-neon/20 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-electric/20 blur-[100px]" />

          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">05 — Resume</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Grab the <span className="text-neon-gradient">full story.</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                A concise, designed PDF with every credential, tool, and project that defines my creative-tech
                practice.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover-glow"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground hover:border-neon transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </a>
              </div>
            </div>

            <div className="relative tilt-card">
              <div className="aspect-[3/4] rounded-2xl glass overflow-hidden p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                  <div>
                    <h3 className="font-display font-bold">Francis Vinoth</h3>
                    <p className="text-xs text-muted-foreground">Creative Developer</p>
                  </div>
                  <FileText className="w-6 h-6 text-neon" />
                </div>
                <div className="space-y-3 flex-1">
                  {["Experience", "Education", "Skills", "Projects", "Achievements"].map((s, i) => (
                    <div key={s}>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-neon mb-1">{s}</div>
                      <div className="space-y-1">
                        <div className="h-1.5 rounded-full bg-secondary w-full" />
                        <div className="h-1.5 rounded-full bg-secondary" style={{ width: `${60 + i * 8}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="shimmer absolute inset-0 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
