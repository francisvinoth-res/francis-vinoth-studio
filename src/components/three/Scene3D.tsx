/**
 * Scroll-driven 3D background.
 *
 * Each object is "pinned" to a page section and travels through the screen with a parallax
 * lag while you scroll, rotating as it passes:
 *   - </> code brackets            (software development)  — hero, right
 *   - film reel + running film strip (video editing)      — hero, left
 *   - code editor window that types (software development) — skills, left
 *   - clapperboard that claps        (video editing)       — projects, right
 *   - database stack                 (software development) — experience, left
 *   - film strip wave                (video editing)       — certificates/contact, right
 *
 * Loaded only in the browser (see Background3D.tsx), never during pre-rendering.
 */
import { Canvas, useFrame, useThree, type RootState } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

const NEON = "#66fc73";
const ELECTRIC = "#00cfff";
const VIOLET = "#a78bfa";
const PARALLAX = 0.7; // objects move at 70% of the page speed -> depth

/* ------------------------------------------------------------------ */
/* Scroll + section positions (shared, updated outside React)          */
/* ------------------------------------------------------------------ */

const scroll = { target: 0, smooth: 0, velocity: 0 };
const sections = new Map<string, { top: number; height: number }>();

function measureSections() {
  document.querySelectorAll<HTMLElement>("section[id]").forEach((el) => {
    const r = el.getBoundingClientRect();
    sections.set(el.id, { top: r.top + window.scrollY, height: r.height });
  });
}

function ScrollTracker() {
  useEffect(() => {
    const onScroll = () => (scroll.target = window.scrollY);
    onScroll();
    scroll.smooth = scroll.target;
    measureSections();
    const ro = new ResizeObserver(measureSections);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureSections);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureSections);
    };
  }, []);

  useFrame((_, delta) => {
    const prev = scroll.smooth;
    scroll.smooth += (scroll.target - scroll.smooth) * Math.min(1, delta * 6);
    const v = (scroll.smooth - prev) / Math.max(delta, 1e-3);
    scroll.velocity += (v - scroll.velocity) * 0.1;
  });
  return null;
}

/* ------------------------------------------------------------------ */
/* Anchoring: pins a group to a section and side of the screen         */
/* ------------------------------------------------------------------ */

type AnchorProps = {
  section: string;
  at: number; // 0 = top of section, 1 = bottom
  side: "left" | "right";
  inset?: number; // distance from the screen edge, world units
  scale?: number;
  children: (state: { d: number; t: number }) => ReactNode;
  onFrame?: (group: THREE.Group, info: { d: number; t: number; state: RootState }) => void;
};

/** Returns the responsive scale factor for the current viewport (smaller on phones). */
function useResponsive() {
  const { viewport } = useThree();
  const narrow = viewport.width < 9;
  return { factor: narrow ? 0.55 : viewport.width < 13 ? 0.8 : 1, narrow, viewport };
}

function Anchor({ section, at, side, inset = 1.9, scale = 1, children, onFrame }: AnchorProps) {
  const group = useRef<THREE.Group>(null);
  const { factor, narrow, viewport } = useResponsive();
  const info = useRef({ d: 0, t: 0 });

  useFrame((state) => {
    const g = group.current;
    const s = sections.get(section);
    if (!g || !s) return;
    const anchorPx = s.top + s.height * at;
    // distance of the anchor from the middle of the screen, in px
    const d = anchorPx - (scroll.smooth + state.size.height / 2);
    const pxPerUnit = state.size.height / state.viewport.height;
    const y = (-d * PARALLAX) / pxPerUnit;

    g.visible = Math.abs(y) < state.viewport.height * 1.2;
    if (!g.visible) return;

    const fromEdge = narrow ? 0.45 : inset * factor;
    const x = (state.viewport.width / 2 - fromEdge) * (side === "right" ? 1 : -1);
    g.position.set(x, y, 0);
    g.scale.setScalar(scale * factor);

    info.current.d = d / 1000;
    info.current.t = state.clock.elapsedTime;
    onFrame?.(g, { ...info.current, state });
  });

  // viewport is read so the anchor re-renders when the canvas resizes
  void viewport;
  return <group ref={group}>{children(info.current)}</group>;
}

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function useRoundedBox(w: number, h: number, d: number, r: number, bevel = 0.03) {
  return useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(w, h, r), {
      depth: d,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 8,
    });
    g.center();
    return g;
  }, [w, h, d, r, bevel]);
}

const glow = (color: string, intensity = 0.55) =>
  new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    metalness: 0.25,
    roughness: 0.3,
  });

const MAT = {
  neon: glow(NEON),
  electric: glow(ELECTRIC),
  violet: glow(VIOLET, 0.5),
  dark: new THREE.MeshStandardMaterial({ color: "#10141b", metalness: 0.4, roughness: 0.45 }),
  darker: new THREE.MeshStandardMaterial({ color: "#0b0e13", metalness: 0.3, roughness: 0.6 }),
  metal: new THREE.MeshStandardMaterial({
    color: "#aab4c3",
    metalness: 0.85,
    roughness: 0.28,
    emissive: ELECTRIC,
    emissiveIntensity: 0.06,
  }),
  disk: new THREE.MeshStandardMaterial({
    color: "#2a3646",
    metalness: 0.6,
    roughness: 0.35,
    emissive: ELECTRIC,
    emissiveIntensity: 0.08,
  }),
  diskTop: new THREE.MeshStandardMaterial({
    color: "#334155",
    metalness: 0.5,
    roughness: 0.3,
    emissive: NEON,
    emissiveIntensity: 0.12,
  }),
  chalk: new THREE.MeshStandardMaterial({
    color: "#e5e7eb",
    emissive: "#e5e7eb",
    emissiveIntensity: 0.25,
  }),
};

/* ------------------------------------------------------------------ */
/* Software development objects                                        */
/* ------------------------------------------------------------------ */

/** Glowing  </>  */
function CodeBrackets() {
  const bar = useRoundedBox(1.0, 0.22, 0.22, 0.09);
  const slash = useRoundedBox(1.9, 0.2, 0.2, 0.09);
  const a = 0.62;
  return (
    <Anchor
      section="home"
      at={0.36}
      side="right"
      inset={1.75}
      scale={0.85}
      onFrame={(g, { d, t }) => {
        g.rotation.y = Math.sin(t * 0.5) * 0.35 + d * 2.2;
        g.rotation.x = Math.sin(t * 0.7) * 0.12 - d * 0.6;
        g.rotation.z = Math.sin(t * 0.4) * 0.05;
        g.position.y += Math.sin(t * 1.1) * 0.08;
      }}
    >
      {() => (
        <>
          {/* < */}
          <group position={[-1.25, 0, 0]}>
            <group rotation={[0, 0, a]}>
              <mesh geometry={bar} material={MAT.neon} position={[0.5, 0, 0]} />
            </group>
            <group rotation={[0, 0, -a]}>
              <mesh geometry={bar} material={MAT.neon} position={[0.5, 0, 0]} />
            </group>
          </group>
          {/* / */}
          <mesh geometry={slash} material={MAT.electric} rotation={[0, 0, 1.2]} />
          {/* > */}
          <group position={[1.25, 0, 0]}>
            <group rotation={[0, 0, -a]}>
              <mesh geometry={bar} material={MAT.neon} position={[-0.5, 0, 0]} />
            </group>
            <group rotation={[0, 0, a]}>
              <mesh geometry={bar} material={MAT.neon} position={[-0.5, 0, 0]} />
            </group>
          </group>
        </>
      )}
    </Anchor>
  );
}

const CODE_LINES = [
  { indent: 0, w: 1.1, c: VIOLET },
  { indent: 1, w: 1.5, c: ELECTRIC },
  { indent: 2, w: 0.9, c: NEON },
  { indent: 2, w: 1.3, c: "#e5e7eb" },
  { indent: 1, w: 0.6, c: ELECTRIC },
  { indent: 1, w: 1.2, c: NEON },
  { indent: 2, w: 0.8, c: VIOLET },
  { indent: 0, w: 0.3, c: "#e5e7eb" },
];

/** Editor window whose code "types itself" as you scroll */
function CodeWindow() {
  const panel = useRoundedBox(3.0, 2.15, 0.06, 0.14, 0.02);
  const rim = useRoundedBox(3.08, 2.23, 0.02, 0.16, 0.01);
  const lines = useRef<(THREE.Mesh | null)[]>([]);
  const cursor = useRef<THREE.Mesh>(null);
  const lineMats = useMemo(() => CODE_LINES.map((l) => glow(l.c, 0.7)), []);
  const left = -1.25;
  const lineGeo = useMemo(() => new THREE.BoxGeometry(1, 0.085, 0.02), []);

  return (
    <Anchor
      section="skills"
      at={0.45}
      side="left"
      inset={1.55}
      scale={0.85}
      onFrame={(g, { d, t }) => {
        g.rotation.y = 0.5 + Math.sin(d * 2) * 0.3 + Math.sin(t * 0.4) * 0.05;
        g.rotation.x = -0.08 + Math.sin(t * 0.5) * 0.04;
        g.position.y += Math.sin(t * 0.9) * 0.06;

        // typing: lines appear one after another, driven by time + scroll
        const typed = (t * 1.4 + Math.abs(d) * 6) % (CODE_LINES.length + 3);
        CODE_LINES.forEach((l, i) => {
          const m = lines.current[i];
          if (!m) return;
          const f = THREE.MathUtils.clamp(typed - i, 0, 1);
          m.scale.x = Math.max(l.w * f, 0.0001);
          m.position.x = left + l.indent * 0.22 + (l.w * f) / 2;
        });
        const cur = Math.min(Math.floor(typed), CODE_LINES.length - 1);
        if (cursor.current) {
          const l = CODE_LINES[cur];
          const f = THREE.MathUtils.clamp(typed - cur, 0, 1);
          cursor.current.position.set(
            left + l.indent * 0.22 + l.w * f + 0.06,
            0.5 - cur * 0.2,
            0.05,
          );
          cursor.current.visible = Math.sin(t * 8) > 0;
        }
      }}
    >
      {() => (
        <>
          <mesh geometry={rim} material={MAT.electric} position={[0, 0, -0.05]} />
          <mesh geometry={panel} material={MAT.darker} />
          {/* title bar */}
          <mesh position={[0, 0.89, 0.04]} material={MAT.dark}>
            <boxGeometry args={[2.96, 0.3, 0.02]} />
          </mesh>
          {["#ff5f56", "#ffbd2e", "#27c93f"].map((c, i) => (
            <mesh key={c} position={[-1.3 + i * 0.17, 0.89, 0.06]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.6} />
            </mesh>
          ))}
          {CODE_LINES.map((l, i) => (
            <mesh
              key={i}
              ref={(m) => {
                lines.current[i] = m;
              }}
              geometry={lineGeo}
              material={lineMats[i]}
              position={[left, 0.5 - i * 0.2, 0.05]}
            />
          ))}
          <mesh ref={cursor} material={MAT.neon}>
            <boxGeometry args={[0.07, 0.14, 0.02]} />
          </mesh>
        </>
      )}
    </Anchor>
  );
}

/** Stack of glowing database disks */
function DatabaseStack() {
  const disks = [0.55, 0, -0.55];
  return (
    <Anchor
      section="experience"
      at={0.5}
      side="left"
      inset={1.25}
      scale={0.8}
      onFrame={(g, { d, t }) => {
        g.rotation.y = t * 0.3 + d * 2.5;
        g.rotation.x = 0.35 + Math.sin(t * 0.6) * 0.05;
        g.rotation.z = Math.sin(d * 1.5) * 0.15;
        g.position.y += Math.sin(t * 1.0) * 0.06;
        // the disks spread apart while the section passes through the screen
        g.children.forEach((c, i) => {
          if (c.userData.disk) c.position.y = disks[i] * (1 + Math.min(Math.abs(d) * 0.8, 0.6));
        });
      }}
    >
      {() => (
        <>
          {disks.map((y, i) => (
            <group key={i} position={[0, y, 0]} userData={{ disk: true }}>
              <mesh material={MAT.disk}>
                <cylinderGeometry args={[0.75, 0.75, 0.38, 48]} />
              </mesh>
              <mesh position={[0, 0.195, 0]} rotation={[-Math.PI / 2, 0, 0]} material={MAT.diskTop}>
                <circleGeometry args={[0.72, 48]} />
              </mesh>
              <mesh
                position={[0, 0.19, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={i === 1 ? MAT.electric : MAT.neon}
              >
                <torusGeometry args={[0.75, 0.035, 12, 64]} />
              </mesh>
              <mesh
                position={[0, -0.19, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={i === 1 ? MAT.electric : MAT.neon}
              >
                <torusGeometry args={[0.75, 0.035, 12, 64]} />
              </mesh>
              {/* status light */}
              <mesh position={[0.45, 0, 0.6]} material={MAT.neon}>
                <sphereGeometry args={[0.05, 12, 12]} />
              </mesh>
            </group>
          ))}
        </>
      )}
    </Anchor>
  );
}

/* ------------------------------------------------------------------ */
/* Video editing objects                                               */
/* ------------------------------------------------------------------ */

/** Film frame drawn on a canvas: dark film base, sprocket holes and a little "picture" */
function makeFrameTexture(sky: string, sun: string) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 200;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0e1116";
  g.fillRect(0, 0, 256, 200);
  // picture
  const grad = g.createLinearGradient(0, 30, 0, 170);
  grad.addColorStop(0, sky);
  grad.addColorStop(1, "#0b0e13");
  g.fillStyle = grad;
  g.fillRect(26, 32, 204, 136);
  g.fillStyle = sun;
  g.beginPath();
  g.arc(170, 78, 18, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#05070a";
  g.beginPath();
  g.moveTo(26, 168);
  g.lineTo(90, 100);
  g.lineTo(130, 140);
  g.lineTo(170, 110);
  g.lineTo(230, 168);
  g.closePath();
  g.fill();
  // sprocket holes
  for (let i = 0; i < 6; i++) {
    const x = 14 + i * 42;
    g.clearRect(x, 8, 20, 14);
    g.clearRect(x, 178, 20, 14);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function useFrameMaterials() {
  return useMemo(
    () =>
      [
        [NEON, "#eaffea"],
        [ELECTRIC, "#e0f7ff"],
        [VIOLET, "#fff1c2"],
      ].map(
        ([sky, sun]) =>
          new THREE.MeshStandardMaterial({
            map: makeFrameTexture(sky, sun),
            transparent: true,
            alphaTest: 0.5,
            side: THREE.DoubleSide,
            emissive: "#ffffff",
            emissiveMap: makeFrameTexture(sky, sun),
            emissiveIntensity: 0.35,
            roughness: 0.6,
          }),
      ),
    [],
  );
}

/** Frames that run along a 3D curve; scrolling "plays" the film. */
function FilmStrip({
  points,
  count = 12,
  size = 0.62,
  speed = 1,
}: {
  points: [number, number, number][];
  count?: number;
  size?: number;
  speed?: number;
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points],
  );
  const mats = useFrameMaterials();
  const geo = useMemo(() => new THREE.PlaneGeometry(size, size * 0.78), [size]);
  const frames = useRef<(THREE.Mesh | null)[]>([]);
  const tmp = useMemo(
    () => ({
      tangent: new THREE.Vector3(),
      up: new THREE.Vector3(0, 0, 1),
      m: new THREE.Matrix4(),
    }),
    [],
  );

  useFrame((state) => {
    const offset = scroll.smooth * 0.00035 * speed + state.clock.elapsedTime * 0.012 * speed;
    frames.current.forEach((f, i) => {
      if (!f) return;
      const u = (((i / count + offset) % 1) + 1) % 1;
      curve.getPointAt(u, f.position);
      curve.getTangentAt(u, tmp.tangent);
      // lay the frame along the strip: x = direction of travel
      const xAxis = tmp.tangent.normalize();
      const zAxis = tmp.up
        .clone()
        .sub(xAxis.clone().multiplyScalar(tmp.up.dot(xAxis)))
        .normalize();
      const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis);
      tmp.m.makeBasis(xAxis, yAxis, zAxis);
      f.quaternion.setFromRotationMatrix(tmp.m);
      // fade in/out at the ends of the strip
      const edge = Math.min(u, 1 - u) * 8;
      f.scale.setScalar(THREE.MathUtils.clamp(edge, 0, 1));
    });
  });

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            frames.current[i] = m;
          }}
          geometry={geo}
          material={mats[i % mats.length]}
        />
      ))}
    </>
  );
}

/** Film reel: two metal disks with holes, wound film, spins with the scroll */
function FilmReel() {
  const disk = useMemo(() => {
    const s = new THREE.Shape();
    s.absarc(0, 0, 1, 0, Math.PI * 2, false);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
      const h = new THREE.Path();
      h.absarc(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.24, 0, Math.PI * 2, true);
      s.holes.push(h);
    }
    const c = new THREE.Path();
    c.absarc(0, 0, 0.1, 0, Math.PI * 2, true);
    s.holes.push(c);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 48,
    });
    g.center();
    return g;
  }, []);
  const spin = useRef<THREE.Group>(null);
  const strip = useMemo<[number, number, number][]>(
    () => [
      [0.75, -0.2, 0],
      [1.0, 0.7, 0.3],
      [0.45, 1.7, 0.1],
      [0.6, 2.8, -0.2],
      [-0.1, 3.9, 0.2],
      [0.1, 5.2, 0],
    ],
    [],
  );

  return (
    <Anchor
      section="home"
      at={0.7}
      side="left"
      inset={1.75}
      scale={0.9}
      onFrame={(g, { d, t }) => {
        g.rotation.y = 0.45 + Math.sin(t * 0.3) * 0.08 + d * 0.4;
        g.rotation.x = -0.1;
        if (spin.current) spin.current.rotation.z = -(scroll.smooth * 0.004 + t * 0.4);
      }}
    >
      {() => (
        <>
          <group ref={spin}>
            <mesh geometry={disk} material={MAT.metal} position={[0, 0, 0.16]} />
            <mesh geometry={disk} material={MAT.metal} position={[0, 0, -0.16]} />
            {/* wound film */}
            <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.darker}>
              <cylinderGeometry args={[0.72, 0.72, 0.26, 48]} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.dark}>
              <cylinderGeometry args={[0.16, 0.16, 0.4, 24]} />
            </mesh>
            <mesh position={[0, 0, 0.22]} material={MAT.electric}>
              <torusGeometry args={[1.0, 0.025, 12, 80]} />
            </mesh>
          </group>
          <FilmStrip points={strip} count={12} size={0.6} />
        </>
      )}
    </Anchor>
  );
}

/** Clapperboard: the clapper opens and snaps shut as you scroll */
function Clapperboard() {
  const arm = useRef<THREE.Group>(null);
  const stripes = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 48;
    const g = c.getContext("2d")!;
    g.fillStyle = "#111";
    g.fillRect(0, 0, 256, 48);
    g.fillStyle = "#f5f5f5";
    for (let x = -48; x < 300; x += 64) {
      g.beginPath();
      g.moveTo(x, 48);
      g.lineTo(x + 32, 48);
      g.lineTo(x + 64, 0);
      g.lineTo(x + 32, 0);
      g.closePath();
      g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({
      map: t,
      roughness: 0.5,
      emissive: "#ffffff",
      emissiveMap: t,
      emissiveIntensity: 0.15,
    });
  }, []);
  const body = useRoundedBox(1.9, 1.3, 0.1, 0.08, 0.02);

  return (
    <Anchor
      section="projects"
      at={0.5}
      side="right"
      inset={2.1}
      onFrame={(g, { d, t }) => {
        g.rotation.y = -0.45 + Math.sin(d * 2.2) * 0.35;
        g.rotation.x = 0.05 + Math.sin(t * 0.5) * 0.05;
        g.rotation.z = Math.sin(t * 0.6) * 0.04;
        g.position.y += Math.sin(t * 0.9) * 0.07;
        if (arm.current) {
          // open/close with scroll, with an extra kick when scrolling fast
          const open = 0.5 + 0.5 * Math.sin(scroll.smooth * 0.006);
          const kick = Math.min(Math.abs(scroll.velocity) / 3000, 0.25);
          arm.current.rotation.z = 0.04 + open * 0.42 + kick;
        }
      }}
    >
      {() => (
        <>
          <mesh geometry={body} material={MAT.darker} position={[0, -0.25, 0]} />
          {/* striped band on the body */}
          <mesh position={[0, 0.25, 0.07]} material={stripes}>
            <boxGeometry args={[1.9, 0.28, 0.02]} />
          </mesh>
          {/* chalk lines */}
          {[0.0, -0.3, -0.6].map((y, i) => (
            <mesh key={y} position={[i === 0 ? -0.2 : -0.35, y, 0.07]} material={MAT.chalk}>
              <boxGeometry args={[i === 0 ? 1.1 : 0.8, 0.035, 0.01]} />
            </mesh>
          ))}
          <mesh position={[0.55, -0.45, 0.07]} material={MAT.neon}>
            <boxGeometry args={[0.45, 0.32, 0.01]} />
          </mesh>
          {/* hinged clapper arm */}
          <group ref={arm} position={[-0.95, 0.42, 0]}>
            <mesh position={[0.95, 0.14, 0]} material={stripes}>
              <boxGeometry args={[1.9, 0.28, 0.1]} />
            </mesh>
            <mesh position={[0, 0, 0.07]} material={MAT.metal}>
              <cylinderGeometry args={[0.06, 0.06, 0.06, 16]} />
            </mesh>
          </group>
        </>
      )}
    </Anchor>
  );
}

/** A loose wave of film frames floating through the lower sections */
function FilmWave() {
  const points = useMemo<[number, number, number][]>(
    () => [
      [0.5, -3, 0],
      [-0.6, -1.5, 0.5],
      [0.6, 0, -0.3],
      [-0.5, 1.5, 0.4],
      [0.5, 3, 0],
    ],
    [],
  );
  return (
    <Anchor
      section="certificates"
      at={0.85}
      side="right"
      inset={1.4}
      onFrame={(g, { d, t }) => {
        g.rotation.y = -0.4 + Math.sin(t * 0.3) * 0.1;
        g.rotation.z = 0.15 + d * 0.3;
      }}
    >
      {() => <FilmStrip points={points} count={10} size={0.7} speed={-1.3} />}
    </Anchor>
  );
}

/* ------------------------------------------------------------------ */
/* Ambient particles                                                   */
/* ------------------------------------------------------------------ */

function Particles() {
  const { viewport } = useThree();
  const items = useMemo(() => {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 22 }, (_, i) => ({
      x: rnd() * 2 - 1,
      y: rnd() * 2 - 1,
      z: -2 - rnd() * 4,
      s: 0.05 + rnd() * 0.08,
      depth: 0.2 + rnd() * 0.5,
      mat: i % 3 === 0 ? MAT.electric : i % 3 === 1 ? MAT.neon : MAT.violet,
      spin: rnd() * 2,
    }));
  }, []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const H = viewport.height * 1.6;
    items.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      const pxPerUnit = state.size.height / state.viewport.height;
      const raw = p.y * H + (scroll.smooth * p.depth) / pxPerUnit;
      m.position.set(p.x * viewport.width * 0.75, ((((raw + H / 2) % H) + H) % H) - H / 2, p.z);
      m.rotation.x = m.rotation.y = state.clock.elapsedTime * p.spin * 0.3;
    });
  });

  return (
    <>
      {items.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          material={p.mat}
          scale={p.s}
        >
          <octahedronGeometry args={[1, 0]} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */

export default function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 12], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ScrollTracker />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      <pointLight position={[-7, 3, 5]} intensity={60} color={NEON} />
      <pointLight position={[7, -3, 5]} intensity={60} color={ELECTRIC} />

      <Particles />
      <CodeBrackets />
      <FilmReel />
      <CodeWindow />
      <Clapperboard />
      <DatabaseStack />
      <FilmWave />
    </Canvas>
  );
}
