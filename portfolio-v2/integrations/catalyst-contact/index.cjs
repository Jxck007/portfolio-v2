"use strict";
const { handleContact, verifyTurnstile, makeStore, MAX_BYTES, ORIGIN } = require("./handler.cjs");

async function readBody(req) {
  const declared = req.headers?.["content-length"];
  if (declared !== undefined && (!/^\d+$/.test(String(declared)) || Number(declared) > MAX_BYTES)) return null;
  if (req.body !== undefined) {
    const text = typeof req.body === "string" ? req.body
      : Buffer.isBuffer(req.body) ? req.body.toString("utf8") : JSON.stringify(req.body);
    return typeof text === "string" && Buffer.byteLength(text) <= MAX_BYTES ? text : null;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += bytes.length;
    if (size > MAX_BYTES) return null;
    chunks.push(bytes);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function catalystServices(req) {
  // These official packages are installed only in the dedicated Catalyst function.
  // Do not put administrative credentials into the static site.
  let app;
  async function getApp() {
    if (!app) {
      const { zcAuth } = require("@zcatalyst/auth");
      app = await zcAuth.init(req, { scope: "admin" });
    }
    return app;
  }
  return {
    verify: verifyTurnstile,
    async getStore() {
      const { Datastore } = require("@zcatalyst/datastore");
      return makeStore(new Datastore(await getApp()));
    },
    async getSender() {
      const { Email } = require("@zcatalyst/mail");
      const mail = new Email(await getApp());
      return async (config) => {
        const sent = await mail.sendMail(config);
        // An API receipt is acceptance for delivery, not proof of inbox arrival.
        if (sent?.from_email !== config.from_email || !Array.isArray(sent?.to_email)
            || sent.to_email.length !== 1 || sent.to_email[0] !== config.to_email[0]) {
          throw new Error("unconfirmed provider receipt");
        }
      };
    },
  };
}
function buildHandler(servicesFactory = catalystServices, env = process.env) {
  return async function contact(req, res) {
    const origin = req.headers?.origin;
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Vary", "Origin");
    if (origin === ORIGIN) res.setHeader("Access-Control-Allow-Origin", ORIGIN);
    if (req.method === "OPTIONS" && origin === ORIGIN) {
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      res.statusCode = 204;
      res.end();
      return;
    }
    const reply = (status, body) => { res.statusCode = status; res.end(JSON.stringify(body)); };
    if (env.CONTACT_INTEGRATION_ENABLED !== "yes") {
      reply(503, { ok: false, errors: [{message: "Contact form is unavailable. Please email me directly."}] });
      return;
    }
    if (origin !== ORIGIN) {
      reply(403, {ok: false, errors:[{message: "Origin is not permitted."}]});
      return;
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST, OPTIONS");
      reply(405, {ok:false, errors:[{message:"Use POST."}]});
      return;
    }
    try {
      const body = await readBody(req);
      if (body === null) {
        reply(413, {ok:false, errors:[{message:"Message is too large."}]});
        return;
      }
      const result = await handleContact({
        method: req.method, origin, contentType: req.headers["content-type"], body,
      }, servicesFactory(req), {
        enabled: true, turnstileSecret: env.CONTACT_TURNSTILE_SECRET, dedupeSecret: env.CONTACT_DEDUPE_SECRET,
      });
      reply(result.status, result.body);
    } catch {
      // Do not log raw requests, message bodies, provider errors or credentials.
      reply(503, { ok:false, errors:[{message:"Contact form is unavailable. Please email me directly."}] });
    }
  };
}
module.exports = buildHandler();
module.exports.buildHandler = buildHandler;
