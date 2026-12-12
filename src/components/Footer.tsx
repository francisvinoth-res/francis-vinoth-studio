import { ArrowUp, Github, Linkedin, Instagram } from "lucide-react";
import { contact, profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs font-mono text-muted-foreground tracking-wider">
          Designed & Developed by <span className="text-neon">{profile.name}</span> · ©{" "}
          {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-3">
          {[
            { Icon: Github, label: "GitHub", href: contact.github },
            { Icon: Instagram, label: "Instagram", href: contact.instagram },
            { Icon: Linkedin, label: "LinkedIn", href: contact.linkedin },
          ].map(({ Icon, label, href }) => (
            <a
              key={label}
              aria-label={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-neon hover:border-neon transition-all"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs text-muted-foreground hover:text-neon hover:border-neon transition-all"
        >
          <ArrowUp className="w-3 h-3" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
