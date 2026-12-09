import { useSyncExternalStore } from "react";
import DotGrid from "./vendor/react-bits/DotGrid.jsx";

const motionQuery =
  "(prefers-reduced-motion: no-preference) and (pointer: fine)";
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
  const animate = useSyncExternalStore(watchMotion, readMotion, noMotion);
  const dark = useSyncExternalStore(watchTheme, readTheme, noMotion);

  return (
    <div className="portfolio-grid__mount">
      {animate && (
        <DotGrid
          baseColor={dark ? "#C1AB8D" : "#69442E"}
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
          opacity={dark ? 0.22 : 0.34}
          intro={false}
          clickShock={false}
          dpr={1}
        />
      )}
    </div>
  );
}
