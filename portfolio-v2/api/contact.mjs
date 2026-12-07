// Vercel Node function; all credentials and recipient remain server-side.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const reply = (code, message) => res.status(code).json({ message });
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return reply(405, 'Use POST.'); }
  const required = ['CONTACT_ORIGIN','CONTACT_TO','CONTACT_FROM','RESEND_API_KEY','TURNSTILE_SECRET_KEY','UPSTASH_REDIS_REST_URL','UPSTASH_REDIS_REST_TOKEN'];
  if (required.some(key => !process.env[key])) return reply(503, 'Email delivery is not configured yet. Please use the published email or LinkedIn links.');
  if (req.headers.origin !== process.env.CONTACT_ORIGIN) return reply(403, 'Request origin is not allowed.');
  if (!String(req.headers['content-type']).startsWith('application/json')) return reply(415, 'Use JSON.');
  if (Number(req.headers['content-length'] || 0) > 12000) return reply(413, 'Message is too large.');
  let body;
  try {
    if (req.body) {
      const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      if (Buffer.byteLength(raw) > 12000) return reply(413, 'Message is too large.');
      body = JSON.parse(raw);
    } else {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (Buffer.byteLength(raw) > 12000) return reply(413, 'Message is too large.'); }
      body = JSON.parse(raw);
    }
  } catch { return reply(400, 'Invalid message.'); }
  const {name,email,category,message,website,token} = body || {};
  const categories = ['Internship','Job opportunity','Collaboration','Project inquiry','General'];
  if (website) return reply(400, 'Message could not be accepted.');
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100 || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || /[\r\n]/.test(email) || !categories.includes(category) || typeof message !== 'string' || message.trim().length < 20 || message.length > 4000 || typeof token !== 'string' || token.length > 2048) return reply(400, 'Check your name, email, category and message (20–4000 characters).');
  try {
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method:'POST', body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:token}), signal:AbortSignal.timeout(10000) });
    const captcha = await check.json();
    if (!captcha.success || captcha.hostname !== new URL(process.env.CONTACT_ORIGIN).hostname || captcha.action !== 'contact') return reply(400, 'Please complete the spam check again.');
    // Rate key uses Vercel's trusted client address, hashed to avoid storing raw IPs.
    const {createHash} = await import('node:crypto');
    const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const hash = createHash('sha256').update(String(ip)).digest('hex').slice(0,32);
    const key = `contact:${hash}:${Math.floor(Date.now()/3600000)}`;
    const limit = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/pipeline`, {method:'POST',headers:{Authorization:`Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify([['INCR',key],['EXPIRE',key,3600]]),signal:AbortSignal.timeout(10000)});
    const count = await limit.json();
    if (!limit.ok || count.some(item=>item.error) || !Number.isInteger(count[0]?.result)) throw new Error('Rate service unavailable');
    if (count[0].result > 5) { res.setHeader('Retry-After','3600'); return reply(429,'Too many messages. Please try again later.'); }
    const send = await fetch('https://api.resend.com/emails', {method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.CONTACT_FROM,to:[process.env.CONTACT_TO],reply_to:email,subject:`Portfolio: ${category}`,text:`From: ${name.trim()}\nEmail: ${email}\nCategory: ${category}\n\n${message.trim()}`}),signal:AbortSignal.timeout(10000)});
    const result = await send.json();
    if (!send.ok || !result.id) throw new Error('Email provider rejected message');
    return reply(200,'Your message was accepted for delivery. Thank you.');
  } catch { return reply(502,'Delivery could not be confirmed. Please try later or use the published email link.'); }
}
