"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";
import "./styles.css";

export function AppTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"counting" | "parting" | "done">("counting");
  const [progress, setProgress] = useState(0);
  const [routeSweepKey, setRouteSweepKey] = useState(0);
  const isFirstRender = useRef(true);

  // Initial cinema aperture shutter reveal (runs once on load, respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      return;
    }

    const duration = 640;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Fast cubic ease-out so it feels kinetic and decisive
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("parting");
        window.setTimeout(() => {
          setPhase("done");
        }, 540);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Crisp 360ms GPU shutter sweep on client-side route navigation
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setRouteSweepKey((k) => k + 1);
  }, [pathname]);

  return (
    <>
      {phase !== "done" ? (
        <div
          className={`app-shutter ${phase === "parting" ? "is-parting" : ""}`}
          aria-hidden="true"
        >
          <div className="app-shutter__blade app-shutter__blade--top" />
          <div className="app-shutter__blade app-shutter__blade--bottom" />

          <div className="app-shutter__hud">
            <div className="app-shutter__meta">
              <span className="app-shutter__brand">LEVI .26</span>
              <span className="app-shutter__role">
                FULL-STACK &amp; AI ARCHITECTURE
              </span>
            </div>

            <div className="app-shutter__line-track">
              <div
                className="app-shutter__line-fill"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="app-shutter__footer">
              <span>HANOI · 21.0285° N</span>
              <span className="app-shutter__count sc-nums">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>
      ) : null}

      {routeSweepKey > 0 ? (
        <div
          key={`route-sweep-${routeSweepKey}`}
          className="route-sweep"
          aria-hidden="true"
        />
      ) : null}

      <div
        key={pathname}
        className={`page-stage ${phase === "done" || phase === "parting" ? "is-entered" : ""}`}
      >
        {children}
      </div>
    </>
  );
}
