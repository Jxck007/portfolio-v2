import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import LogoLoop from "./LogoLoop.jsx";
import "./stack-marquee.css";

type Logo = { title: string; alt: string; src: string; icon: string };
type Source = "hover" | "focus" | "select";
type StackProps = { infrastructure: Logo[]; delivery: Logo[] };

const subscribeHydration = () => () => {};
const hydrated = () => true;
const staticMarkup = () => false;
const INFRA = "Infrastructure and cloud technologies";
const DELIVERY = "Automation, delivery and supporting technologies";

function useMedia(query: string, serverValue: boolean) {
  const read = useCallback(() => window.matchMedia(query).matches, [query]);
  const subscribe = useCallback(
    (change: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", change);
      return () => media.removeEventListener("change", change);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, read, () => serverValue);
}

const logoIcon = (logo: Logo) => (
  <img
    src={logo.src}
    width="52"
    height="52"
    data-icon={logo.icon}
    alt=""
    loading="lazy"
    decoding="async"
    draggable={false}
  />
);

function StaticTrack({ logos, label }: { logos: Logo[]; label: string }) {
  return (
    // biome-ignore lint/a11y/noRedundantRoles: Safari removes list semantics when list-style is none.
    <ul className="stack-marquee__static" aria-label={label} role="list">
      {logos.map((logo) => (
        <li key={logo.title}>
          {logoIcon(logo)}
          <span>{logo.title}</span>
        </li>
      ))}
    </ul>
  );
}

export default function StackMarquee({ infrastructure, delivery }: StackProps) {
  const ready = useSyncExternalStore(
    subscribeHydration,
    hydrated,
    staticMarkup,
  );
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const small = useMedia("(max-width: 37.5em)", false);
  const medium = useMedia("(max-width: 64em)", false);
  const pointerFine = useMedia("(hover: hover) and (pointer: fine)", false);
  const [paused, setPaused] = useState(false);
  const [hoveredName, setHoveredName] = useState("");
  const [focusedName, setFocusedName] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const name = focusedName || hoveredName || selectedName;
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => () => clearTimeout(holdTimer.current), []);

  const reveal = useCallback((title: string, source: Source) => {
    if (source === "hover") {
      setHoveredName(title);
      return;
    }
    if (source === "focus") {
      setFocusedName(title);
      return;
    }
    clearTimeout(holdTimer.current);
    setSelectedName(title);
    holdTimer.current = setTimeout(() => setSelectedName(""), 1800);
  }, []);

  return (
    <div className="stack-marquee">
      {ready && !reduced ? (
        <>
          <div className="stack-marquee__controls">
            <div className="stack-marquee__hint">
              <span className="stack-marquee__caption" aria-hidden="true">
                {name}
              </span>
              {!name && <span>Drag or swipe to browse</span>}
            </div>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume logo motion" : "Pause logo motion"}
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
          <LogoLoop
            logos={infrastructure}
            renderItem={logoIcon}
            onLogoReveal={reveal}
            paused={paused || Boolean(selectedName)}
            layout="line"
            direction="left"
            speed={small ? 23 : 40}
            logoHeight={small ? 36 : medium ? 44 : 52}
            gap={small ? 37 : medium ? 48 : 63}
            hoverSpeed={0}
            fadeOut
            fadeOutWidth={0.085}
            scaleOnHover={pointerFine}
            magnify={pointerFine ? 0.08 : 0}
            muted={0.13}
            draggable
            intro={false}
            ariaLabel={INFRA}
          />
          <LogoLoop
            logos={delivery}
            renderItem={logoIcon}
            onLogoReveal={reveal}
            paused={paused || Boolean(selectedName)}
            layout="line"
            direction="right"
            speed={small ? 19 : 33}
            logoHeight={small ? 34 : medium ? 41 : 47}
            gap={small ? 34 : medium ? 45 : 59}
            hoverSpeed={0}
            fadeOut
            fadeOutWidth={0.085}
            scaleOnHover={pointerFine}
            magnify={pointerFine ? 0.08 : 0}
            muted={0.13}
            draggable
            intro={false}
            ariaLabel={DELIVERY}
          />
        </>
      ) : (
        <>
          <StaticTrack logos={infrastructure} label={INFRA} />
          <StaticTrack logos={delivery} label={DELIVERY} />
        </>
      )}
    </div>
  );
}
