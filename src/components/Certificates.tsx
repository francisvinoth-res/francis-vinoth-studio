import { useEffect, useRef, useState } from "react";
import { Award, ExternalLink } from "lucide-react";

type Cert = {
  title: string;
  org: string;
  year: string;
  image: string;
  url?: string;
};

// Placeholder certificate images (gradient SVGs as data URIs for lightweight previews)
const makePlaceholder = (label: string, from: string, to: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'>
      <defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
        <stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/>
      </linearGradient></defs>
      <rect width='600' height='400' fill='#0a0a0a'/>
      <rect x='20' y='20' width='560' height='360' fill='url(%23g)' opacity='0.25' rx='14'/>
      <rect x='20' y='20' width='560' height='360' fill='none' stroke='${from}' stroke-opacity='0.5' rx='14'/>
      <text x='50%' y='48%' text-anchor='middle' fill='#ffffff' font-family='Inter,sans-serif' font-size='28' font-weight='700'>${label}</text>
      <text x='50%' y='60%' text-anchor='middle' fill='#9ca3af' font-family='Inter,sans-serif' font-size='14'>CERTIFICATE</text>
    </svg>`
  )}`;

const certificates: Cert[] = [
  { title: "Full-Stack Web Development", org: "Coursera · Meta", year: "2024", image: makePlaceholder("Web Dev", "#39ff14", "#00d4ff") },
  { title: "Flutter App Development Workshop", org: "GDSC · College Chapter", year: "2024", image: makePlaceholder("Flutter", "#00d4ff", "#39ff14") },
  { title: "National Level Tech Symposium", org: "Anna University", year: "2023", image: makePlaceholder("Symposium", "#a855f7", "#00d4ff") },
  { title: "Adobe Creative Suite Mastery", org: "Adobe Certified", year: "2023", image: makePlaceholder("Adobe", "#ff4d6d", "#a855f7") },
  { title: "UI/UX Design Seminar", org: "Design Hub India", year: "2024", image: makePlaceholder("UI / UX", "#39ff14", "#a855f7") },
  { title: "AI & Machine Learning Bootcamp", org: "IIT Madras Online", year: "2024", image: makePlaceholder("AI / ML", "#00d4ff", "#ff4d6d") },
  { title: "Event Branding — Cultural Fest", org: "College Cultural Committee", year: "2023", image: makePlaceholder("Branding", "#39ff14", "#00d4ff") },
  { title: "Video Editing Masterclass", org: "Skillshare", year: "2023", image: makePlaceholder("Editing", "#a855f7", "#39ff14") },
  { title: "Hackathon Finalist", org: "Smart India Hackathon", year: "2024", image: makePlaceholder("Hackathon", "#ff4d6d", "#00d4ff") },
  { title: "Public Speaking Workshop", org: "Toastmasters Intl.", year: "2023", image: makePlaceholder("Speaking", "#00d4ff", "#a855f7") },
];

export function Certificates() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  // Touch drag
  const dragRef = useRef<{ startX: number; startOffset: number; active: boolean }>({
    startX: 0,
    startOffset: 0,
    active: false,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 60; // px per second

    const step = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!paused && !dragRef.current.active) {
        offsetRef.current -= speed * dt;
        const halfWidth = track.scrollWidth / 2;
        if (-offsetRef.current >= halfWidth) {
          offsetRef.current += halfWidth;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [paused]);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    dragRef.current.active = true;
    dragRef.current.startX = e.touches[0].clientX;
    dragRef.current.startOffset = offsetRef.current;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.touches[0].clientX - dragRef.current.startX;
    offsetRef.current = dragRef.current.startOffset + dx;
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };
  const onTouchEnd = () => {
    dragRef.current.active = false;
    // Normalize offset within first half
    const track = trackRef.current;
    if (track) {
      const halfWidth = track.scrollWidth / 2;
      while (-offsetRef.current >= halfWidth) offsetRef.current += halfWidth;
      while (offsetRef.current > 0) offsetRef.current -= halfWidth;
    }
  };

  // Duplicate list for seamless infinite loop
  const loop = [...certificates, ...certificates];

  return (
    <section id="certificates" className="relative py-32 overflow-hidden">
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-neon/40"
            style={{
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animation: `float ${8 + (i % 6)}s ease-in-out ${i * 0.4}s infinite`,
              opacity: 0.35,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-16 animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
          07 — Recognitions
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
          Certificates &amp; <span className="text-neon-gradient">Achievements.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          A collection of academic recognitions, creative accomplishments, workshops, seminars, and event contributions.
        </p>
      </div>

      <div
        className="relative group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Cinematic edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 md:w-48 z-20 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 md:w-48 z-20 bg-gradient-to-l from-background via-background/80 to-transparent" />

        <div
          className="overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-8 w-max will-change-transform px-6"
            style={{ transform: "translate3d(0,0,0)" }}
          >
            {loop.map((c, i) => (
              <article
                key={i}
                className="group/card relative w-[280px] md:w-[340px] shrink-0 rounded-2xl glass border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:border-neon/60 hover:shadow-2xl"
                style={{ ['--tw-shadow-color' as any]: 'var(--neon)' }}
              >
                {/* Glow border */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--neon) 25%, transparent), transparent 60%)",
                  }}
                />

                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.title} certificate`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                    <Award className="w-3.5 h-3.5 text-neon" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
                      {c.year}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug line-clamp-2">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.org}</p>

                  <a
                    href={c.url || "#"}
                    onClick={(e) => !c.url && e.preventDefault()}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neon hover:text-electric transition-colors"
                  >
                    View Certificate <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
