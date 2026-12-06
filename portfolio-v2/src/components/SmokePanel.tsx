import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  Component,
  lazy,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { motionPolicy, scenePolicy } from "./motionPolicy";

const SmokeScene = lazy(() => import("./SmokeScene"));

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

function Diagram() {
  return (
    <svg
      role="img"
      aria-labelledby="diagram-title"
      viewBox="0 0 440 84"
      className="w-full"
    >
      <title id="diagram-title">Infrastructure diagram: Git to CI to CDN</title>
      <path
        d="M118 42h42m120 0h42"
        fill="none"
        stroke="#475569"
        strokeWidth="3"
      />
      <g fill="#e2e8f0" stroke="#475569" strokeWidth="2">
        <rect x="2" y="10" width="116" height="64" rx="8" />
        <rect x="162" y="10" width="116" height="64" rx="8" />
        <rect x="322" y="10" width="116" height="64" rx="8" />
      </g>
      <g textAnchor="middle" fill="#0f172a" fontWeight="700">
        <text x="60" y="48">
          Git
        </text>
        <text x="220" y="48">
          CI
        </text>
        <text x="380" y="48">
          CDN
        </text>
      </g>
    </svg>
  );
}

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p data-scene-state="fallback">Static scene fallback</p>
    ) : (
      this.props.children
    );
  }
}

export default function SmokePanel() {
  const scope = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const marker = useRef<HTMLParagraphElement>(null);
  const [mode, setMode] = useState<"initial" | "reduced" | "full">("initial");
  const [scene, setScene] = useState<"fallback" | "webgl">("fallback");
  const [sceneReady, setSceneReady] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      let graphics = false;
      if (!query.matches) {
        try {
          // Release the temporary probe before React Three Fiber asks for its own context.
          const probe = document.createElement("canvas").getContext("webgl2");
          graphics = probe !== null;
          probe?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
          graphics = false;
        }
      }
      setMode(motionPolicy(query.matches));
      setScene(scenePolicy(query.matches, graphics));
      if (query.matches || !graphics) setSceneReady(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (mode !== "full" || !title.current || !marker.current) return;
      const heading = title.current;
      const target = marker.current;
      const split = SplitText.create(heading, { type: "words" });
      heading.dataset.splitWords = String(split.words.length);
      gsap
        .timeline({
          onComplete: () => {
            heading.dataset.timelineDone = "true";
          },
        })
        .from(split.words, {
          y: 5,
          opacity: 0.7,
          duration: 0.12,
          stagger: 0.03,
        });
      gsap.from(target, {
        y: 6,
        duration: 0.12,
        scrollTrigger: {
          trigger: target,
          start: "top 80%",
          onEnter: () => {
            target.dataset.entered = "true";
          },
        },
      });
      return () => {
        split.revert();
        delete heading.dataset.splitWords;
        delete heading.dataset.timelineDone;
        delete target.dataset.entered;
      };
    },
    { scope, dependencies: [mode], revertOnUpdate: true },
  );

  return (
    <section
      ref={scope}
      className="space-y-5 rounded-xl border border-slate-300 bg-white p-5"
      data-motion={mode}
    >
      <h2 ref={title} className="text-xl font-semibold">
        React and motion smoke test
      </h2>
      <button
        type="button"
        className="rounded-md bg-slate-900 px-3 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={() => setCount((count) => count + 1)}
      >
        Hydration counter: {count}
      </button>
      <Diagram />
      <div
        className="h-44 rounded-md border border-slate-300 p-1"
        data-smoke-scene
      >
        <SceneBoundary>
          {scene === "webgl" ? (
            <Suspense
              fallback={<p data-scene-state="loading">Loading test scene</p>}
            >
              <div
                className="h-full"
                data-scene-state={sceneReady ? "webgl" : "loading"}
              >
                <SmokeScene onReady={() => setSceneReady(true)} />
              </div>
            </Suspense>
          ) : (
            <p data-scene-state="fallback">Static scene fallback</p>
          )}
        </SceneBoundary>
      </div>
      <div className="smoke-spacer" aria-hidden="true" />
      <p ref={marker} className="text-sm font-medium" data-scroll-marker>
        ScrollTrigger marker
      </p>
      <div className="h-40" aria-hidden="true" />
    </section>
  );
}
