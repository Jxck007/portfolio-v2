import { describe, expect, it } from "vitest";
import { motionPolicy, scenePolicy } from "../../src/components/motionPolicy";

describe("progressive rendering policy", () => {
  it("keeps motion and WebGL opt-out accessible", () => {
    expect(motionPolicy(true)).toBe("reduced");
    expect(motionPolicy(false)).toBe("full");
    expect(scenePolicy(true, true)).toBe("fallback");
    expect(scenePolicy(false, false)).toBe("fallback");
    expect(scenePolicy(false, true)).toBe("webgl");
  });
});
