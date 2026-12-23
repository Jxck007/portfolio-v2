"use strict";

// Standalone, opt-in candidate. Nothing here is imported into the static site.
const { createHmac } = require("node:crypto");
const OWNER = "hello@jxcks.dev";
const MAX_BYTES = 16384;
const MAX_MONTHLY_CONTACTS = 40; // At most 80 outbound email attempts/month from this form.
const TABLE = "ContactIntake";
const ORIGIN = "https://jxcks.dev";
const THANK_YOU = "Thanks for reaching out! Your note was received for delivery. I will get back to you when I can. — JXCK";
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function response(status, message, extra = {}) {
  return { status, body: status >= 200 && status < 300
    ? { ok: true, ...extra }
    : { ok: false, errors: [{ message }] } };
}
function validEmail(value) {
  if (typeof value !== "string" || value.length > 254 || !EMAIL.test(value)) return false;
  const [local] = value.split("@");
  return local.length <= 64 && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..");
}
function parsePayload(raw) {
  if (typeof raw !== "string" || Buffer.byteLength(raw) > MAX_BYTES) return null;
  let input;
  try { input = JSON.parse(raw); } catch { return null; }
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const expected = ["name", "email", "message", "_gotcha", "cf-turnstile-response"];
  if (Object.keys(input).some(key => !expected.includes(key))) return null;
  if (expected.some(key => typeof input[key] !== "string")) return null;
  const { name, email, message } = {name: input.name.trim(), email: input.email.trim(), message: input.message.trim()};
  if (name.length < 2 || name.length > 100 || /[\x00-\x1f\x7f]/.test(name)
      || !validEmail(email) || message.length < 20 || message.length > 4000
      || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)
      || input._gotcha !== "" || !input["cf-turnstile-response"] || input["cf-turnstile-response"].length > 2048) return null;
  return { name, email, message, token: input["cf-turnstile-response"] };
}
function html(value) {
  return value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function outgoing(ownerMessage) {
  if (ownerMessage) {
    const { name, email, message } = ownerMessage;
    return {
      from_email: OWNER, to_email: [OWNER], reply_to: [email],
      subject: "Portfolio contact inquiry",
      content: "<p>Name: " + html(name) + "</p><p>Reply to: " + html(email) +
        "</p><p>" + html(message).replace(/\r?\n/g, "<br>") + "</p>",
    };
  }
  throw new Error("missing message");
}
function acknowledgement(email) {
  return {
    from_email: OWNER, to_email: [email], reply_to: [OWNER],
    subject: "Thanks for contacting JXCK",
    content: "<p>" + html(THANK_YOU) + "</p>",
  };
}

async function verifyTurnstile(token, secret, fetcher = fetch) {
  const result = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(5000),
    headers: {"content-type": "application/json"},
    body: JSON.stringify({ secret, response: token }),
  });
  if (!result.ok) return false;
  const answer = await result.json();
  return answer.success === true && answer.hostname === "jxcks.dev" && answer.action === "portfolio_contact";
}

function makeStore(datastore) {
  const table = datastore.table(TABLE);
  return {
    async slots(month) {
      // Only a server-derived UTC month can ever reach the query.
      if (!/^\d{4}-\d{2}$/.test(month)) throw new Error("invalid month");
      const returned = await datastore.executeZCQLQuery("SELECT BudgetSlot FROM " + TABLE + " WHERE BudgetMonth = '" + month + "' LIMIT 40");
      const rows = Array.isArray(returned) ? returned : returned?.content;
      if (!Array.isArray(rows)) throw new Error("invalid quota result");
      const slots = rows.map(row => row?.[TABLE]?.BudgetSlot);
      if (slots.some(v => typeof v !== "string" || !new RegExp("^" + month + ":(?:[1-9]|[1-3][0-9]|40)$").test(v))) throw new Error("invalid quota row");
      return slots;
    },
    async reserve(row) {
      // BudgetSlot and DedupKey MUST both be UNIQUE and mandatory in Catalyst.
      // One insert is the atomic arbitration point. Never retry unknown/conflicting writes.
      const inserted = await table.insertRow(row);
      const id = inserted?.ROWID;
      if (!["string","number"].includes(typeof id) || (typeof id === "number" && !Number.isSafeInteger(id))
          || !/^\d+$/.test(String(id))) throw new Error("invalid reservation receipt");
      return String(id);
    },
    async status(id, state) {
      await table.updateRow({ ROWID: id, State: state });
    },
  };
}
async function handleContact({ method, origin, contentType, body }, services, config) {
  if (config.enabled !== true || typeof config.turnstileSecret !== "string" || !config.turnstileSecret
      || typeof config.dedupeSecret !== "string" || config.dedupeSecret.length < 32)
    return response(503, "Contact form is unavailable. Please email me directly.");
  if (origin !== ORIGIN) return response(403, "Origin is not permitted.");
  if (method !== "POST") return response(405, "Use POST.");
  if (!/^application\/json(?:\s*;|$)/i.test(contentType || "")) return response(415, "Use JSON.");
  if (typeof body !== "string" || Buffer.byteLength(body) > MAX_BYTES) return response(413, "Message is too large.");
  const submission = parsePayload(body);
  if (!submission) return response(400, "Check the highlighted fields and spam check.");
  try {
    if (!await services.verify(submission.token, config.turnstileSecret))
      return response(403, "Complete the spam check and try again.");
  } catch { return response(503, "Spam check is unavailable. Please email me directly."); }

  const date = (services.now?.() || new Date()).toISOString();
  const month = date.slice(0,7);
  // One submission per normalized recipient address per UTC day.
  const dayKey = createHmac("sha256", config.dedupeSecret)
    .update(date.slice(0,10) + "\n" + submission.email.toLowerCase()).digest("hex");
  let store, rowId;
  try {
    store = await services.getStore();
    const used = new Set(await store.slots(month));
    const slot = Array.from({length: MAX_MONTHLY_CONTACTS}, (_,index) => month + ":" + (index+1)).find(value => !used.has(value));
    if (!slot) return response(429, "The form's monthly limit is reached. Please email me directly.");
    // Private encrypted-text column for recovery. Never log the row or include the token.
    rowId = await store.reserve({
      BudgetMonth: month, BudgetSlot: slot, DedupKey: dayKey, State: "reserved",
      Payload: JSON.stringify({ name: submission.name, email: submission.email, message: submission.message }),
    });
  } catch {
    // Duplicate/concurrent/unknown insert or database error: fail closed, no mail.
    return response(503, "Submission could not be reserved. Do not repeatedly retry; please email me directly.");
  }

  const setState = async (state) => { try { await store.status(rowId, state); } catch { /* reserved row remains recoverable; never resend */ } };
  let send;
  try {
    send = await services.getSender();
    await setState("owner_pending");
    await send(outgoing(submission));
  } catch {
    await setState("owner_unknown");
    return response(503, "Message delivery is unconfirmed. Please use the email link rather than repeatedly submitting.");
  }

  // Never echo visitor content, links, names or arbitrary subject in the visitor email.
  // Sending an owner notice is necessary before attempting a thank-you.
  await setState("owner_accepted");
  try {
    await setState("ack_pending");
    await send(acknowledgement(submission.email));
  } catch {
    await setState("ack_unknown");
    return response(202, "", { acknowledgement: "unconfirmed" });
  }
  await setState("accepted");
  return response(200, "", { acknowledgement: "accepted" });
}

module.exports = { handleContact, verifyTurnstile, makeStore, MAX_BYTES, ORIGIN, OWNER };
