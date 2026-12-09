import { useSyncExternalStore } from "react";
import SpecularButton from "./vendor/react-bits/SpecularButton.jsx";

const query = "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (forced-colors: none)";
const off = () => false;
const readMotion = () => matchMedia(query).matches;
const readTheme = () => document.documentElement.dataset.theme === "dark";

function watchMotion(update) {
  const media = matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function watchTheme(update) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export default function ExploreWork() {
  const animated = useSyncExternalStore(watchMotion, readMotion, off);
  const dark = useSyncExternalStore(watchTheme, readTheme, off);
  return (
    <SpecularButton
      href="#work"
      className="action action--primary hero-specular"
      size="sm"
      radius={10}
      animated={animated}
      lineColor={dark ? "#ffe2ce" : "#a3320c"}
      baseColor={dark ? "#504239" : "#d3c8bb"}
      idleIntensity={0.26}
      intensity={0.8}
      glow={0.42}
      thickness={1.1}
      shineSize={8}
      shineFade={28}
      proximity={72}
      autoAnimate={false}
    >
      Explore work <span aria-hidden="true">↓</span>
    </SpecularButton>
  );
}
