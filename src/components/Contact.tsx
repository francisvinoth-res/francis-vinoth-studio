import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-32 px-6">
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon/60"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">07 — Contact</p>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">
            Let's <span className="text-neon-gradient">create</span> something.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Open to internships, freelance commissions, and any project that needs a creative-tech touch.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-3">
            {[
              { Icon: Mail, label: "Email", value: "francis.vinoth@email.com", href: "mailto:francis.vinoth@email.com" },
              { Icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
              { Icon: Linkedin, label: "LinkedIn", value: "/in/francisvinoth", href: "https://linkedin.com" },
              { Icon: Github, label: "GitHub", value: "@francisvinoth", href: "https://github.com" },
            ].map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 glass rounded-xl p-4 hover:border-neon transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-neon/10 flex items-center justify-center group-hover:bg-neon/20 transition-colors">
                  <Icon className="w-4 h-4 text-neon" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</div>
                  <div className="text-sm text-foreground truncate">{value}</div>
                </div>
              </a>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
            className="md:col-span-3 glass-strong rounded-3xl p-8 space-y-5"
          >
            {[
              { label: "Name", type: "text", placeholder: "Your name" },
              { label: "Email", type: "email", placeholder: "you@email.com" },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  className="w-full bg-input/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/20 transition-all"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-input/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/20 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium hover-glow"
            >
              {sent ? "Message sent ✦" : (
                <>
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
