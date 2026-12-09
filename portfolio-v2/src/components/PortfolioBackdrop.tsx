import { useEffect, useRef, useSyncExternalStore } from "react";
import DotGrid from "./vendor/react-bits/DotGrid.jsx";

const motionQuery =
  "(prefers-reduced-motion: no-preference) and (pointer: fine)";
const mobileMotionQuery =
  "(prefers-reduced-motion: no-preference) and (pointer: coarse) and (forced-colors: none)";
const cell = 26; // Matches the repeating CSS dot tile.
const noMotion = () => false;
const readMotion = () => matchMedia(motionQuery).matches;
const readTheme = () => document.documentElement.dataset.theme === "dark";

function watchMotion(change: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

function watchTheme(change: () => void) {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export default function PortfolioBackdrop() {
  const mount = useRef<HTMLDivElement>(null);
  const animate = useSyncExternalStore(watchMotion, readMotion, noMotion);
  const dark = useSyncExternalStore(watchTheme, readTheme, noMotion);

  useEffect(() => {
    const grid = mount.current?.closest<HTMLElement>(".portfolio-grid");
    if (!grid) return;
    const query = matchMedia(mobileMotionQuery);
    let frame = 0;
    const update = () => {
      frame = 0;
      // A whole tile looks identical, so wrapping never jumps at the edges.
      const shift = (Math.max(0, window.scrollY) * 0.28) % cell;
      grid.style.setProperty("--grid-scroll-y", `-${shift.toFixed(2)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      grid.style.removeProperty("--grid-scroll-y");
    };
    const sync = () => {
      stop();
      if (!query.matches) return;
      update();
      window.addEventListener("scroll", schedule, { passive: true });
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div className="portfolio-grid__mount" ref={mount}>
      {animate && (
        <DotGrid
          baseColor={dark ? "#C1AB8D" : "#514A41"}
          activeColor={dark ? "#FF936A" : "#AD3F1A"}
          dotSize={1.85}
          gap={25}
          proximity={115}
          strength={0.28}
          tension={0.12}
          swell={0.38}
          stretch={0.22}
          glow={0.2}
          fade={0}
          opacity={dark ? 0.22 : 0.27}
          intro={false}
          clickShock={false}
          dpr={1}
        />
      )}
    </div>
  );
}
