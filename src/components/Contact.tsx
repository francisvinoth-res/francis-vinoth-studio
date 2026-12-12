import { Mail, Phone, Github, Linkedin, Instagram, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { contact } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

const links = [
  { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { Icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
  { Icon: Github, label: "GitHub", value: contact.githubHandle, href: contact.github },
  { Icon: Instagram, label: "Instagram", value: contact.instagramHandle, href: contact.instagram },
  { Icon: Linkedin, label: "LinkedIn", value: contact.linkedinHandle, href: contact.linkedin },
];

const inputClass =
  "w-full bg-input/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/20 transition-all";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // Sends the message to my inbox through FormSubmit (https://formsubmit.co) — no backend needed.
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (data.get("_honey")) return;

    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          _subject: `Portfolio message from ${data.get("name")}`,
          _replyto: data.get("email"),
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) {
        throw new Error(json.message || "Something went wrong.");
      }
      form.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : `Couldn't send your message. Please email me at ${contact.email}.`,
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-32 px-6">
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon/60"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              animation: `float ${4 + (i % 6)}s ease-in-out infinite`,
              animationDelay: `${(i % 4) * 1}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
            08 — Contact
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">
            Let's <span className="text-neon-gradient">build</span> something.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Open to internships, software roles, freelance work, and creative collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-3">
            {links.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 hover:border-neon transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-neon/10 flex items-center justify-center group-hover:bg-neon/20 transition-colors">
                  <Icon className="w-4 h-4 text-neon" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {label}
                  </div>
                  <div className="text-sm text-foreground truncate">{value}</div>
                </div>
              </a>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="md:col-span-3 glass-strong rounded-3xl p-8 space-y-5"
          >
            {/* honeypot */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

            <div>
              <label
                htmlFor="name"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell me about your project..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium hover-glow disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : status === "sent" ? (
                "Message sent ✦"
              ) : (
                <>
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <p role="status" className="min-h-5 text-center text-xs">
              {status === "sent" && (
                <span className="text-neon">Thanks! Your message has been delivered.</span>
              )}
              {status === "error" && <span className="text-destructive">{error}</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
