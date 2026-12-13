import { Mail, Phone, Github, Linkedin, Instagram, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { contact, web3formsAccessKey } from "@/data/site";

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

  // Sends the message to my inbox through Web3Forms (https://web3forms.com) — no backend needed.
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", web3formsAccessKey);
    data.append("subject", `Portfolio message from ${data.get("name")}`);
    data.append("from_name", "Portfolio contact form");

    setStatus("sending");
    setError("");
    try {
      // The visitor's "email" field is used by Web3Forms as the reply-to address.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!json.success) {
        console.error("Web3Forms error:", json.message);
        throw new Error("Web3Forms rejected the message");
      }
      form.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setError(`Couldn't send your message. Please email me at ${contact.email}.`);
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
            {/* Honeypot: real visitors never tick this hidden box, so Web3Forms drops bot posts. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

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
