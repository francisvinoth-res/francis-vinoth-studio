import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#academics", label: "Academics" },
  { href: "#resume", label: "Resume" },
  { href: "#certificates", label: "Certificates" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <nav
        className={`mx-auto max-w-6xl px-5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "glass-strong rounded-2xl py-3 px-5" : ""
        }`}
        style={scrolled ? { width: "calc(100% - 2rem)" } : undefined}
      >
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          <span className="text-neon-gradient">FV</span>
          <span className="text-foreground">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px bg-neon scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover-glow"
        >
          Let's Talk
        </a>

        <button
          aria-label="Menu"
          className="md:hidden p-2 rounded-lg glass"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-5 h-0.5 bg-foreground mb-1.5" />
          <div className="w-5 h-0.5 bg-foreground mb-1.5" />
          <div className="w-3 h-0.5 bg-foreground" />
        </button>
      </nav>

      {open && (
        <div className="md:hidden mx-4 mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-neon"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
