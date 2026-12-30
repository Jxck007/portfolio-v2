import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { onRequestPost } from "../../functions/api/portfolio-feedback.js";

const origin = "https://jxcks.dev";
const env = { FEEDBACK_SEND_ENABLED: "1", FEEDBACK_RESEND_KEY: "mock", FEEDBACK_TURNSTILE_SECRET: "mock" };
const makeRequest = (overrides = {}, source = origin) => new Request(origin + "/api/portfolio-feedback", {
  method: "POST",
  headers: { Origin: source, "Content-Type": "application/json" },
  body: JSON.stringify({ category: "Bug", message: "A safe mock report", email: "", page: "/", id: crypto.randomUUID(), token: "mock-token", ...overrides }),
});

test("feedback routes only after verification, without external sends", async () => {
  const original = globalThis.fetch;
  const sent = [];
  let action = "portfolio_feedback";
  let failAck = false;
  globalThis.fetch = async (url, opts) => {
    if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      return Response.json({ success: true, hostname: "jxcks.dev", action });
    }
    assert.equal(url, "https://api.resend.com/emails");
    const mail = JSON.parse(opts.body);
    sent.push(mail);
    return mail.subject === "Thanks for your feedback" && failAck
      ? Response.json({}, { status: 429 }) : Response.json({ id: "mock" });
  };
  try {
    const call = (request, bindings = env) => onRequestPost({ request, env: bindings });
    assert.equal((await call(makeRequest(), {})).status, 503);
    assert.equal((await call(makeRequest({}, "https://example.com"))).status, 403);
    assert.equal((await call(makeRequest({ email: "wrong\r\nBcc: someone@example.com" }))).status, 400);
    assert.equal((await call(makeRequest({ message: "x".repeat(13000) }))).status, 400);
    action = "wrong";
    assert.equal((await call(makeRequest())).status, 400);
    assert.equal(sent.length, 0);
    const testing = { ...env, FEEDBACK_SEND_ENABLED: "0", FEEDBACK_SMOKE_ENABLED: "1" };
    assert.equal((await call(makeRequest(), testing)).status, 403);
    assert.equal((await call(makeRequest({ smoke: true, email: "visitor@example.com" }), testing)).status, 403);
    assert.equal(sent.length, 0);
    action = "portfolio_feedback";
    assert.deepEqual(await (await call(makeRequest())).json(), { ok: true, acknowledgement: "not_requested" });
    assert.equal(sent.length, 1);
    assert.deepEqual(sent[0].to, ["hello@jxcks.dev"]);
    assert.equal(sent[0].reply_to, undefined);
    assert.deepEqual(await (await call(makeRequest({ email: "visitor@example.com" }))).json(), { ok: true, acknowledgement: "accepted" });
    assert.deepEqual(sent[2].to, ["visitor@example.com"]);
    assert.equal(sent[2].from, "Jegadeesh <hello@jxcks.dev>");
    assert.equal(sent[2].reply_to, "hello@jxcks.dev");
    assert.equal(sent[2].subject, "Thanks for your feedback");
    // Pin the exact owner-approved HTML and plaintext body; subject is a separate mail field.
    const digest = (body) => createHash("sha256").update(body, "utf8").digest("hex");
    assert.equal(digest(sent[2].html), "e3a70daa543576e43adf3513534b6f3c5c939e1a770fefd4ec2af204d4acb32b");
    assert.equal(digest(sent[2].text), "f3d0cdc7235dbe290f05a3642c9538284934860fe4badfccc10fa1f39fb422cf");
    assert.equal(sent[1].reply_to, "visitor@example.com");
    assert.deepEqual(sent[1].to, ["hello@jxcks.dev"]);
    assert.doesNotMatch(sent[2].text, /mock report/);
    assert.match(sent[2].html, /SITE FEEDBACK/);
    assert.match(sent[2].html, /https:\/\/jxcks\.dev\//);
    assert.doesNotMatch(sent[2].html, /mock report/);
    assert.equal(sent[0].html, undefined);
    failAck = true;
    assert.deepEqual(await (await call(makeRequest({ email: "visitor@example.com" }))).json(), { ok: true, acknowledgement: "failed" });
  } finally {
    globalThis.fetch = original;
  }
});
