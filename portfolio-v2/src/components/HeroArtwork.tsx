import { useSyncExternalStore } from "react";
import DitherVeil from "./vendor/react-bits/DitherVeil.jsx";

const query =
  "(prefers-reduced-motion: reduce), (pointer: coarse), (forced-colors: active)";
const motionOff = () => true;
const readMotion = () => matchMedia(query).matches;
const readTheme = () => document.documentElement.dataset.theme === "dark";
const fallbackTheme = () => false;

function watchMotion(change: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

function watchTheme(change: () => void) {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export default function HeroArtwork({ src }: { src: string }) {
  const reduce = useSyncExternalStore(watchMotion, readMotion, motionOff);
  const night = useSyncExternalStore(watchTheme, readTheme, fallbackTheme);
  return (
    <div className="hero-artwork__mount">
      {!reduce && (
        <DitherVeil
          src={src}
          cutout
          paperPrint={!night}
          fit="contain"
          className="hero-artwork__veil"
          pattern="noise"
          pixelSize={2}
          palette="duotone"
          levels={2}
          inkColor={night ? "#191916" : "#F4F0E7"}
          paperColor={night ? "#F1E9DD" : "#2B2520"}
          contrast={night ? 1.12 : 1.26}
          brightness={night ? 0.085 : 0.14}
          revealRadius={100}
          softness={0.66}
          linger={0.42}
          rimColor={night ? "#FF936A" : "#A3320C"}
          rim={night ? 0.05 : 0.025}
          reverse={false}
          wander={false}
          clickBurst={false}
        />
      )}
    </div>
  );
}
