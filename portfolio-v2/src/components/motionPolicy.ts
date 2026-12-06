export type RenderPolicy = "reduced" | "full";

export function motionPolicy(reducedMotion: boolean): RenderPolicy {
  return reducedMotion ? "reduced" : "full";
}

export function scenePolicy(shouldReduceMotion: boolean, hasWebGL: boolean) {
  return shouldReduceMotion || !hasWebGL ? "fallback" : "webgl";
}
