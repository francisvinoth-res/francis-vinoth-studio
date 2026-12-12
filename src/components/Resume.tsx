import { useEffect, useState } from "react";
import { Download, FileText, Eye, X, ExternalLink } from "lucide-react";
import { profile, resume } from "@/data/site";

export function Resume() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="resume" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="glass-strong rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-neon/20 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-electric/20 blur-[100px]" />

          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
                06 — Resume
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Grab the <span className="text-neon-gradient">full story.</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                My education, technical skills, projects and certifications in one concise PDF —
                view it here or download a copy.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={resume.file}
                  download={resume.downloadName}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover-glow"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground hover:border-neon transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
              </div>
            </div>

            <div className="relative tilt-card">
              <div className="aspect-[3/4] rounded-2xl glass overflow-hidden p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                  <div>
                    <h3 className="font-display font-bold">{profile.name}</h3>
                    <p className="text-xs text-muted-foreground">Software Developer</p>
                  </div>
                  <FileText className="w-6 h-6 text-neon" />
                </div>
                <div className="space-y-3 flex-1">
                  {["Education", "Skills", "Projects", "Certificates", "Achievements"].map(
                    (s, i) => (
                      <div key={s}>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-neon mb-1">
                          {s}
                        </div>
                        <div className="space-y-1">
                          <div className="h-1.5 rounded-full bg-secondary w-full" />
                          <div
                            className="h-1.5 rounded-full bg-secondary"
                            style={{ width: `${60 + i * 8}%` }}
                          />
                        </div>
                      </div>
                    ),
                  )}
                </div>
                <div className="shimmer absolute inset-0 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[90vh] rounded-2xl glass-strong overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-border">
              <span className="font-display font-semibold">Resume — {profile.name}</span>
              <div className="flex items-center gap-2">
                <a
                  href={resume.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs hover:border-neon transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open in new tab
                </a>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-full glass flex items-center justify-center hover:border-neon transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              title="Resume preview"
              src={`${resume.file}#view=FitH`}
              className="flex-1 w-full bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
