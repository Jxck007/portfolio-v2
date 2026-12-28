const categories = new Set(["Bug", "Idea", "Other"]);
const origin = "https://jxcks.dev";
const sender = "hello@jxcks.dev";
const thanks = "Hi, thanks for taking the time to leave feedback on my portfolio. I appreciate it. If there’s anything you’d like to add, just reply here.\n\nJegadeesh";
const maxBody = 12000;
const json = (data, status = 200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
});

async function readPayload(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let raw = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBody) {
        await reader.cancel();
        return null;
      }
      raw += decoder.decode(value, { stream: true });
    }
    return JSON.parse(raw + decoder.decode());
  } catch {
    return null;
  }
}

async function send(key, idempotencyKey, mail) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${key}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({ from: `Jegadeesh <${sender}>`, ...mail }),
    signal: AbortSignal.timeout(4500),
  });
  return res.ok && typeof (await res.json()).id === "string";
}

export async function onRequestPost({ request, env }) {
  const live = env.FEEDBACK_SEND_ENABLED === "1";
  const smoke = env.FEEDBACK_SMOKE_ENABLED === "1";
  if ((!live && !smoke) || !env.FEEDBACK_RESEND_KEY || !env.FEEDBACK_TURNSTILE_SECRET) return json({ ok: false }, 503);
  if (new URL(request.url).origin !== origin || request.headers.get("Origin") !== origin ||
      request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") return json({ ok: false }, 403);

  const d = await readPayload(request);
  if (!d || Array.isArray(d) || typeof d !== "object") return json({ ok: false }, 400);
  if (d.honeypot) return json({ ok: false }, 400);
  const email = d.email;
  const message = typeof d.message === "string" ? d.message.trim() : "";
  if (!categories.has(d.category) || message.length < 3 || message.length > 2000 ||
      typeof d.page !== "string" || !/^\/(?:[A-Za-z0-9/_-]{0,239})$/.test(d.page) ||
      typeof d.id !== "string" || !/^[0-9a-f-]{36}$/.test(d.id) ||
      typeof d.token !== "string" || d.token.length === 0 || d.token.length > 2048 ||
      typeof email !== "string" || email.length > 254 || (email && !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email))) {
    return json({ ok: false }, 400);
  }
  // The short-lived prelaunch test can send only to the owner's two inboxes.
  if (!live && (d.smoke !== true || (email && email !== "jdnk007@gmail.com"))) return json({ ok: false }, 403);
  // Token is single-use and checked before either email can be sent.
  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: env.FEEDBACK_TURNSTILE_SECRET, response: d.token }),
      signal: AbortSignal.timeout(3500),
    });
    if (!verification.ok) return json({ ok: false }, 503);
    const check = await verification.json();
    if (check.success !== true || check.hostname !== "jxcks.dev" || check.action !== "portfolio_feedback") {
      return json({ ok: false, code: "challenge" }, 400);
    }
    const inbox = await send(env.FEEDBACK_RESEND_KEY, `portfolio-feedback/${d.id}/inbox`, {
      to: [sender],
      subject: `Portfolio feedback: ${d.category}`,
      text: `Category: ${d.category}\nPage: ${d.page}\nEmail: ${email || "(anonymous)"}\n\n${message}`,
      ...(email ? { reply_to: email } : {}),
    });
    if (!inbox) return json({ ok: false }, 502);
  } catch {
    return json({ ok: false }, 502);
  }
  let acknowledgement = email ? "failed" : "not_requested";
  if (email) {
    try {
      const sent = await send(env.FEEDBACK_RESEND_KEY, `portfolio-feedback/${d.id}/ack`, {
        to: [email], reply_to: sender, subject: "Thanks for your feedback", text: thanks,
      });
      if (sent) acknowledgement = "accepted";
    } catch {
      // Feedback is already accepted. Don’t encourage a duplicate submission.
    }
  }
  return json({ ok: true, acknowledgement });
}
