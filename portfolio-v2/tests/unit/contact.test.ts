import { afterEach, expect, test, vi } from "vitest";

const endpoint = new URL("../../api/contact.mjs", import.meta.url).href;
const { default: handler } = await import(endpoint);
const response = () => ({
  code: 0,
  body: { message: "" },
  setHeader: vi.fn(),
  status(code: number) {
    this.code = code;
    return this;
  },
  json(body: { message: string }) {
    this.body = body;
    return this;
  },
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
test("contact endpoint rejects unsupported methods", async () => {
  const res = response();
  await handler({ method: "GET" }, res);
  expect(res.code).toBe(405);
});
test("contact does not claim delivery without configuration", async () => {
  vi.stubEnv("RESEND_API_KEY", "");
  const res = response();
  await handler({ method: "POST" }, res);
  expect(res.code).toBe(503);
});
function configured() {
  for (const key of [
    "CONTACT_TO",
    "CONTACT_FROM",
    "RESEND_API_KEY",
    "TURNSTILE_SECRET_KEY",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
  ])
    vi.stubEnv(key, "test-placeholder");
  vi.stubEnv("CONTACT_ORIGIN", "https://portfolio.example");
}
test("contact rejects cross-origin requests before calling providers", async () => {
  configured();
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  const res = response();
  await handler(
    { method: "POST", headers: { origin: "https://other.example" } },
    res,
  );
  expect(res.code).toBe(403);
  expect(network).not.toHaveBeenCalled();
});
test("contact rejects oversized requests before calling providers", async () => {
  configured();
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  const res = response();
  await handler(
    {
      method: "POST",
      headers: {
        origin: "https://portfolio.example",
        "content-type": "application/json",
        "content-length": "13000",
      },
    },
    res,
  );
  expect(res.code).toBe(413);
  expect(network).not.toHaveBeenCalled();
});
test("contact rejects invalid fields before calling providers", async () => {
  configured();
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  const res = response();
  await handler(
    {
      method: "POST",
      headers: {
        origin: "https://portfolio.example",
        "content-type": "application/json",
      },
      body: {
        name: "A",
        email: "bad",
        category: "General",
        message: "short",
        token: "test",
      },
    },
    res,
  );
  expect(res.code).toBe(400);
  expect(network).not.toHaveBeenCalled();
});
