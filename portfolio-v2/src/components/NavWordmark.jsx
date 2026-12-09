import { useSyncExternalStore } from "react";
import TechText from "./vendor/react-bits/TechText.jsx";

const query = "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (forced-colors: none)";
const disabledByDefault = () => false;
const readMotion = () =>
  typeof ResizeObserver === "function" &&
  typeof IntersectionObserver === "function" &&
  matchMedia(query).matches;
const watchMotion = (update) => {
  const media = matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
};

export default function NavWordmark() {
  const interactive = useSyncExternalStore(
    watchMotion,
    readMotion,
    disabledByDefault,
  );

  return (
    interactive && (
      <div className="wordmark__graphic" aria-hidden="true">
        <TechText
          text="JXCK."
          align="left"
          fontWeight={840}
          fontSize={24}
          letterSpacing={-0.055}
          accentColor="var(--accent-contrast)"
          reveal="letter"
          dashLength={2}
          dashGap={1}
          strokeWidth={1}
          specks={3}
          selection={true}
          labels={false}
          draggable={false}
          clickKick={false}
          intro="none"
          sweep={false}
          guides={false}
        />
      </div>
    )
  );
}
