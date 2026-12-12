import { useEffect, useMemo, useRef, useState } from "react";
import { Award, ExternalLink, Maximize2, X } from "lucide-react";

import {
  certificates,
  certificateCategories,
  type Certificate,
  type CertificateCategory,
} from "@/data/site";

// Shown if a certificate image file is missing from /public/certificates
const FALLBACK_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'>
    <rect width='600' height='400' fill='#0a0a0a'/>
    <rect x='20' y='20' width='560' height='360' fill='none' stroke='#39ff14' stroke-opacity='0.5' rx='14'/>
    <text x='50%' y='52%' text-anchor='middle' fill='#9ca3af' font-family='sans-serif' font-size='22'>CERTIFICATE</text>
  </svg>`,
)}`;

export function Certificates() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState<CertificateCategory | "all">("all");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  // Touch drag
  const dragRef = useRef<{ startX: number; startOffset: number; active: boolean; moved: boolean }>({
    startX: 0,
    startOffset: 0,
    active: false,
    moved: false,
  });

  const visible = useMemo(
    () => (filter === "all" ? certificates : certificates.filter((c) => c.category === filter)),
    [filter],
  );

  // Restart the strip from the beginning whenever the filter changes
  useEffect(() => {
    offsetRef.current = 0;
    if (trackRef.current) trackRef.current.style.transform = "translate3d(0,0,0)";
  }, [filter]);

  const isPaused = paused || selected !== null;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 60; // px per second

    const step = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!isPaused && !dragRef.current.active) {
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
  }, [isPaused]);

  // Lightbox: close on Escape, lock page scroll
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    dragRef.current.active = true;
    dragRef.current.moved = false;
    dragRef.current.startX = e.touches[0].clientX;
    dragRef.current.startOffset = offsetRef.current;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.touches[0].clientX - dragRef.current.startX;
    if (Math.abs(dx) > 8) dragRef.current.moved = true;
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
  // (repeat short lists first so the strip is always wider than the screen)
  const base = Array.from(
    { length: Math.max(1, Math.ceil(8 / Math.max(visible.length, 1))) },
    () => visible,
  ).flat();
  const loop = [...base, ...base];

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

      <div className="max-w-7xl mx-auto px-6 mb-10 animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon mb-3">
          07 — Recognitions
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
          Certificates &amp; <span className="text-neon-gradient">Achievements.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          {certificates.length} certificates — courses and internships, prizes from technical and
          cultural competitions, and recognition for event coordination.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates">
          {certificateCategories.map((cat) => {
            const count =
              cat.id === "all"
                ? certificates.length
                : certificates.filter((c) => c.category === cat.id).length;
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "glass text-muted-foreground hover:text-neon hover:border-neon"
                }`}
              >
                {cat.label} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Cinematic edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-48 z-20 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-48 z-20 bg-gradient-to-l from-background via-background/80 to-transparent" />

        <div
          className="overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-8 w-max will-change-transform px-6 py-4"
            style={{ transform: "translate3d(0,0,0)" }}
          >
            {loop.map((c, i) => (
              <article
                key={`${filter}-${i}`}
                aria-hidden={i >= base.length ? true : undefined}
                className="group/card relative w-[280px] md:w-[340px] shrink-0 rounded-2xl glass border border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:border-neon/60 hover:shadow-2xl"
                style={{ "--tw-shadow-color": "var(--neon)" } as React.CSSProperties}
              >
                {/* Glow border */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--neon) 25%, transparent), transparent 60%)",
                  }}
                />

                <button
                  type="button"
                  tabIndex={i >= base.length ? -1 : undefined}
                  onClick={() => !dragRef.current.moved && setSelected(c)}
                  className="relative block w-full aspect-[3/2] overflow-hidden cursor-zoom-in"
                  aria-label={`View certificate: ${c.title}`}
                >
                  <img
                    src={c.thumb}
                    alt={`${c.title} — ${c.org}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    width={680}
                    height={460}
                    onError={(e) => {
                      if (e.currentTarget.src !== FALLBACK_IMAGE)
                        e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                    <Award className="w-3.5 h-3.5 text-neon" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
                      {c.year}
                    </span>
                  </div>
                </button>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug line-clamp-2">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{c.org}</p>

                  <button
                    type="button"
                    tabIndex={i >= base.length ? -1 : undefined}
                    onClick={() => setSelected(c)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neon hover:text-electric transition-colors"
                  >
                    View Certificate <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] rounded-2xl glass-strong overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border">
              <div className="min-w-0">
                <h3 className="font-display font-semibold leading-snug">{selected.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selected.org} · {selected.year}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="shrink-0 w-8 h-8 rounded-full glass flex items-center justify-center hover:border-neon transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-auto bg-black/40 flex items-center justify-center">
              <img
                src={selected.image}
                alt={`${selected.title} — ${selected.org}`}
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2 px-5 py-3 border-t border-border">
              <a
                href={selected.image}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs hover:border-neon transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Full size
              </a>
              {selected.url && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {selected.urlLabel ?? "Original PDF"}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
