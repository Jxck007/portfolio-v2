const categories = new Set(["Bug", "Idea", "Other"]);
const origin = "https://jxcks.dev";
const sender = "hello@jxcks.dev";
const thanks = "Hi, thanks for taking the time to leave feedback on my portfolio. I appreciate it.\n\nIf there’s anything you’d like to add, just reply here.\n\nJegadeesh\nhttps://jxcks.dev/\n";
// Fixed HTML only: never echo visitor-submitted text into an acknowledgement.
const thanksHtml = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Thanks for your feedback</title></head><body style=\"margin:0;padding:0;background-color:#f3efe7;color:#241f1b;font-family:Arial,Helvetica,sans-serif;\"><table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" bgcolor=\"#f3efe7\" style=\"background:#f3efe7;\"><tr><td align=\"center\" style=\"padding:24px 12px;\"><table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" bgcolor=\"#fffcf5\" style=\"max-width:560px;background:#fffcf5;border:1px solid #dfd6c8;border-radius:12px;\"><tr><td style=\"padding:22px 26px;background:#24201d;color:#fff7e9;border-radius:11px 11px 0 0;\"><table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\"><tr><td style=\"font-size:26px;font-weight:bold;letter-spacing:-1.5px;\">JXCK<span style=\"color:#eea381;\">.</span></td><td align=\"right\" style=\"font-size:11px;font-weight:bold;letter-spacing:1.6px;color:#f9e4cc;\">PORTFOLIO</td></tr></table></td></tr><tr><td bgcolor=\"#eea381\" height=\"5\" style=\"font-size:1px;line-height:5px;background:#eea381;\">&nbsp;</td></tr><tr><td style=\"padding:32px 26px 22px;\"><p style=\"margin:0 0 14px;color:#934021;font-size:12px;line-height:18px;font-weight:bold;letter-spacing:1.6px;\">SITE FEEDBACK</p><h1 style=\"margin:0 0 17px;font-family:Georgia,'Times New Roman',serif;font-size:36px;font-weight:normal;line-height:1.1;letter-spacing:-1.3px;color:#241f1b;\">Thanks for<br>your feedback.</h1><table role=\"presentation\" cellspacing=\"0\" cellpadding=\"0\"><tr><td bgcolor=\"#f7e4d7\" style=\"background:#f7e4d7;border:1px solid #e9c3a9;border-radius:5px;padding:7px 10px;font-size:10px;line-height:16px;font-weight:bold;letter-spacing:.8px;color:#82391e;\">&#10003;&nbsp; FEEDBACK RECEIVED</td></tr></table><p style=\"margin:26px 0 12px;font-size:16px;line-height:1.65;color:#241f1b;\">Hi, thanks for taking the time to leave feedback on my portfolio. I appreciate it.</p><p style=\"margin:0 0 24px;font-size:16px;line-height:1.65;color:#241f1b;\">If there’s anything you’d like to add, just reply here.</p><p style=\"margin:0;font-size:16px;line-height:1.5;font-weight:bold;\">Jegadeesh</p><p style=\"margin:2px 0 0;color:#66594d;font-size:13px;line-height:1.5;\">JXCK / DevOps &amp; Cloud</p></td></tr><tr><td style=\"padding:18px 26px;border-top:1px solid #dfd6c8;\"><table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\"><tr><td style=\"font-size:14px;font-weight:bold;\"><a href=\"https://jxcks.dev/\" style=\"color:#934021;text-decoration:underline;\">jxcks.dev</a></td><td align=\"right\" style=\"color:#66594d;font-size:12px;\">PORTFOLIO</td></tr></table></td></tr></table></td></tr></table></body></html>";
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
        to: [email], reply_to: sender, subject: "Thanks for your feedback", text: thanks, html: thanksHtml,
      });
      if (sent) acknowledgement = "accepted";
    } catch {
      // Feedback is already accepted. Don’t encourage a duplicate submission.
    }
  }
  return json({ ok: true, acknowledgement });
}
