import { useSyncExternalStore } from "react";
import DitherVeil from "./vendor/react-bits/DitherVeil.jsx";

const query = "(prefers-reduced-motion: reduce)";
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

export default function HeroArtwork({
  light,
  dark,
  portrait = false,
}: {
  light: string;
  dark: string;
  portrait?: boolean;
}) {
  const reduce = useSyncExternalStore(watchMotion, readMotion, motionOff);
  const night = useSyncExternalStore(watchTheme, readTheme, fallbackTheme);
  return (
    <div className="hero-artwork__mount">
      {!reduce && (
        <DitherVeil
          src={night ? dark : light}
          fit={portrait ? "cover" : "contain"}
          className="hero-artwork__veil"
          pattern="bayer"
          pixelSize={2.2}
          palette={portrait ? "duotone" : "rgb"}
          levels={10}
          inkColor="#191916"
          paperColor="#F4F0E7"
          contrast={1}
          brightness={night ? 0.035 : 0.095}
          revealRadius={108}
          softness={0.68}
          linger={0.42}
          rimColor={night ? "#FF936A" : "#C84619"}
          rim={0.04}
          reverse={false}
          wander={false}
          clickBurst={false}
        />
      )}
    </div>
  );
}
