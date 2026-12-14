import { useSyncExternalStore } from "react";
import DitherVeil from "./vendor/react-bits/DitherVeil.jsx";

const query =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const inactive = () => false;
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
  const active = useSyncExternalStore(watchMotion, readMotion, inactive);
  const night = useSyncExternalStore(watchTheme, readTheme, fallbackTheme);
  return (
    <div className="hero-artwork__mount">
      {active && (
        <DitherVeil
          src={src}
          cutout
          tonalPaper
          grainColor={night ? "#C9AE98" : "#765C4D"}
          grainDensity={0.13}
          roundGrain
          fit="contain"
          className={`hero-artwork__veil${night ? "" : " hero-artwork__veil--tonal-paper"}`}
          pattern="noise"
          pixelSize={2}
          palette="duotone"
          levels={2}
          inkColor="#191916"
          paperColor="#F1E9DD"
          contrast={1.12}
          brightness={0.085}
          revealRadius={118}
          softness={0.66}
          linger={0.42}
          rimColor="#FF936A"
          rim={0}
          reverse={false}
          wander={false}
          clickBurst={false}
        />
      )}
    </div>
  );
}
