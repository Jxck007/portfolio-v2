import {
  Component,
  lazy,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

const Scene = lazy(() => import("./OrbitalScene"));
class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Centerpiece() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [dark, setDark] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () =>
      setReduced(
        motion.matches ||
          (navigator.hardwareConcurrency > 0 &&
            navigator.hardwareConcurrency <= 2),
      );
    const updateTheme = () =>
      setDark(
        getComputedStyle(document.documentElement).colorScheme === "dark" ||
          document.documentElement.dataset.theme === "dark",
      );
    updateMotion();
    updateTheme();
    motion.addEventListener("change", updateMotion);
    const theme = new MutationObserver(updateTheme);
    theme.observe(document.documentElement, { attributes: true });
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setRendered(false);
      },
      { rootMargin: "100px" },
    );
    if (host.current) observer.observe(host.current);
    return () => {
      observer.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, []);
  return (
    <div
      ref={host}
      className={`scene-control${rendered ? " scene-control--ready" : ""}`}
      data-scene-theme={dark ? "dark" : "light"}
      aria-label="Architectural sculpture: three layered slabs joined by an orange ring"
      role="img"
    >
      <SceneBoundary>
        {visible && (
          <Suspense fallback={null}>
            <Scene
              active={visible}
              dark={dark}
              reduced={reduced}
              onReady={() => setRendered(true)}
              onLost={() => setRendered(false)}
            />
          </Suspense>
        )}
      </SceneBoundary>
    </div>
  );
}
