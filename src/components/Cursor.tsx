import { useEffect, useState } from "react";

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, input, textarea, [role='button']"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        className="pointer-events-none fixed z-[100] mix-blend-difference transition-transform duration-150 ease-out hidden md:block"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px) scale(${hover ? 0 : 1})`,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-white" />
      </div>
      <div
        className="pointer-events-none fixed z-[100] transition-all duration-300 ease-out hidden md:block"
        style={{
          transform: `translate(${pos.x - 20}px, ${pos.y - 20}px) scale(${hover ? 1.8 : 1})`,
        }}
      >
        <div
          className={`w-10 h-10 rounded-full border ${hover ? "border-neon" : "border-foreground/40"} transition-colors`}
        />
      </div>
    </>
  );
}
