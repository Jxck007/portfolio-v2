import { Component, lazy, type ReactNode, Suspense, useState } from "react";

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
    return this.state.failed ? (
      <span className="scene-message">Static orbital study</span>
    ) : (
      this.props.children
    );
  }
}
export default function Centerpiece() {
  const [active, setActive] = useState(false);
  return (
    <div className="scene-control">
      {active ? (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      ) : (
        <button type="button" onClick={() => setActive(true)}>
          Explore in 3D ↗
        </button>
      )}
    </div>
  );
}
