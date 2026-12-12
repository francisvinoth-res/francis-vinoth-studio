import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Github, Linkedin, Instagram, ArrowDown, Download, FolderGit2 } from "lucide-react";
import { contact, profile, resume } from "@/data/site";

const roles = profile.roles;

/* ---------------- Animated name (intro) ---------------- */

const NAME_WORDS = ["FRANCIS", "VINOTH"];
const P0 = 0.75; // s — playhead starts
const PD = 1.35; // s — playhead sweep duration
const INTRO_END = P0 + PD; // s — name fully rendered
const SLOTS = NAME_WORDS.join(" ").length; // letters + the space, used to sync letters with the playhead
const GLYPHS = "01<>/{}[]#$%&*+=;:ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * The name is "rendered" like a clip on an editing timeline: letters flip in as flickering code
 * glyphs, a playhead with a running timecode sweeps across, and each letter it passes snaps into
 * place with a glow. The letters are animated by CSS (works before JavaScript loads); JavaScript
 * adds the flickering glyphs and drives the playhead, track and timecode.
 */
function AnimatedName() {
  const nameRef = useRef<HTMLSpanElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = nameRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof root.getAnimations !== "function") return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>(".fv-letter")).map((el) => ({
      el,
      glyph: el.querySelector<HTMLElement>(".fv-scramble"),
      resolve: el.getAnimations().find((a) => (a as CSSAnimation).animationName === "fv-resolve"),
    }));
    const playhead = root.querySelector<HTMLElement>(".fv-playhead");
    const timeline = root.querySelector<HTMLElement>(".fv-timeline");
    // Shared clock: the name's own glow animation starts together with the letter animations and
    // runs past the end of the intro, so its currentTime is "seconds since the intro began".
    const clock = root.getAnimations().find((a) => (a as CSSAnimation).animationName === "fv-glow");
    const start = performance.now();
    const elapsed = () =>
      (clock ? Number(clock.currentTime ?? 0) : performance.now() - start) / 1000;
    const TRACK_END = INTRO_END + 0.6;

    const resolved = (a?: Animation) => !a || a.effect?.getComputedTiming().progress != null;
    let raf = 0;
    let lastShuffle = 0;

    const tick = (now: number) => {
      const t = elapsed();
      let pending = 0;
      const shuffle = now - lastShuffle > 55;
      if (shuffle) lastShuffle = now;

      for (const l of letters) {
        if (resolved(l.resolve)) {
          if ("scrambling" in l.el.dataset) {
            delete l.el.dataset.scrambling;
            if (l.glyph) l.glyph.textContent = "";
          }
          continue;
        }
        pending++;
        l.el.dataset.scrambling = "";
        if (shuffle && l.glyph)
          l.glyph.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }

      // Playhead and track are positioned from JS (inline styles) rather than CSS keyframes so they
      // stay exactly in step with the letters on every browser.
      const p = (t - P0) / PD;
      if (playhead) {
        const clamped = Math.min(1, Math.max(0, p));
        playhead.style.left = `${clamped * 100}%`;
        playhead.style.opacity = String(p < 0 || p > 1 ? 0 : Math.min(1, p / 0.05, (1 - p) / 0.08));
      }
      if (timeline) {
        const q = t / TRACK_END;
        timeline.style.transform = `scaleX(${Math.min(1, q / 0.18)})`;
        timeline.style.opacity = String(q < 0.8 ? 1 : Math.max(0, (1 - q) / 0.2));
      }
      if (timecodeRef.current) {
        const frames = Math.floor(Math.min(PD, Math.max(0, t - P0)) * 24);
        // shown through CSS (data-tc) so it never becomes part of the heading text
        timecodeRef.current.dataset.tc = `00:00:${String(Math.floor(frames / 24)).padStart(2, "0")}:${String(frames % 24).padStart(2, "0")}`;
      }

      if (pending > 0 || t < TRACK_END) {
        raf = requestAnimationFrame(tick);
      } else {
        if (playhead) playhead.style.visibility = "hidden";
        if (timeline) timeline.style.visibility = "hidden";
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  let letterIndex = 0;
  return (
    <span ref={nameRef} className="fv-name" style={{ "--end": `${INTRO_END}s` } as CSSProperties}>
      {NAME_WORDS.map((word, w) => (
        <span key={word}>
          {w > 0 && " "}
          <span className="fv-word">
            {word.split("").map((ch, i) => {
              const slot = (w === 0 ? 0 : NAME_WORDS[0].length + 1) + i;
              const style = {
                "--in": `${0.15 + letterIndex++ * 0.045}s`,
                "--res": `${P0 + (PD * (slot + 0.5)) / SLOTS}s`,
                "--j": i,
                "--n": word.length,
              } as CSSProperties;
              return (
                <span key={i} className="fv-letter" style={style}>
                  <span className={w === 0 ? "fv-real text-foreground" : "fv-real fv-grad"}>
                    {ch}
                  </span>
                  <span className="fv-scramble" aria-hidden="true" />
                </span>
              );
            })}
          </span>
        </span>
      ))}
      <span className="fv-timeline hidden md:block" aria-hidden="true" />
      <span className="fv-playhead hidden md:block" aria-hidden="true">
        <span ref={timecodeRef} className="fv-timecode" data-tc="00:00:00:00" />
      </span>
    </span>
  );
}

/** Staggered fade-up for the rest of the hero, after the name intro. */
const rise = (after: number) => ({ "--delay": `${INTRO_END + 0.15 + after}s` }) as CSSProperties;

/* ---------------- Hero ---------------- */

export function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  // start typing the roles once the name intro has finished
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setStarted(true), reduce ? 0 : (INTRO_END + 0.3) * 1000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!started) return;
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
  }, [text, deleting, roleIdx, started]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated grid bg */}
      <div className="absolute inset-0 grid-bg drift opacity-60" />
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-neon/20 blur-[120px] float" />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-electric/20 blur-[120px] float"
        style={{ animationDelay: "2s" }}
      />

      {/* Light streaks */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent"
            style={{
              width: `${30 + ((i * 37) % 40)}%`,
              top: `${10 + i * 12}%`,
              left: `${(i * 53) % 30}%`,
              animation: `drift ${15 + i * 2}s linear infinite`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1
          aria-label="Francis Vinoth"
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.95] mb-8"
        >
          <AnimatedName />
        </h1>

        <p
          className="fv-rise text-xl md:text-2xl text-muted-foreground font-light mb-3 h-8"
          style={rise(0)}
        >
          <span className="cursor-blink">{text}</span>
        </p>
        <p
          className="fv-rise text-sm md:text-base text-muted-foreground/70 max-w-xl mx-auto mb-10"
          style={rise(0.15)}
        >
          {profile.tagline}
        </p>

        <div
          className="fv-rise flex flex-wrap items-center justify-center gap-4 mb-12"
          style={rise(0.3)}
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover-glow"
          >
            <FolderGit2 className="w-4 h-4" />
            View Projects
            <span className="w-0 group-hover:w-4 transition-all overflow-hidden">→</span>
          </a>
          <a
            href={resume.file}
            download={resume.downloadName}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-strong text-foreground font-medium hover:border-neon transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>

        <div className="fv-rise flex items-center justify-center gap-3" style={rise(0.45)}>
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
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-neon hover:border-neon hover:scale-110 transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-neon transition-colors"
      >
        <span className="fv-rise block" style={rise(0.7)}>
          <ArrowDown className="w-5 h-5 float" />
        </span>
      </a>
    </section>
  );
}
