import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";

// three.js is only downloaded in the browser, after the page is visible.
const Scene3D = lazy(() => import("./three/Scene3D"));

class SilentBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed, non-interactive 3D layer behind the page content. */
export function Background3D() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!canUseWebGL()) return;
    // start after the hero name intro (~2.1s) so both animations stay smooth on slower devices
    const id = window.setTimeout(() => setEnabled(true), 2300);
    return () => window.clearTimeout(id);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-45 md:opacity-90 animate-in fade-in duration-1000"
    >
      <SilentBoundary>
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </SilentBoundary>
    </div>
  );
}
