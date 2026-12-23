"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { Readable } = require("node:stream");
const { handleContact, verifyTurnstile, makeStore, ORIGIN, OWNER, MAX_BYTES } = require("./handler.cjs");
const { buildHandler } = require("./index.cjs");
const config = {enabled:true, turnstileSecret: "mock-only", dedupeSecret: "x".repeat(32)};
const now = new Date("2026-12-23T15:00:00Z");
const payload = {name:"Example Visitor",email:"visitor@example.invalid",message:"Hello! A synthetic inquiry for testing only.",_gotcha:"","cf-turnstile-response":"mock-token"};
const request = (p = payload) => ({method:"POST",origin:ORIGIN,contentType:"application/json",body:JSON.stringify(p)});
function fixture(options={}) {
  const records = [];
  const mails = [];
  const status = [];
  const store = {
    slots: async (month) => records.filter(r => r.BudgetMonth === month).map(r => r.BudgetSlot),
    reserve: async (row) => {
      if (options.storeError || records.some(r=>r.BudgetSlot===row.BudgetSlot||r.DedupKey===row.DedupKey)) throw new Error("conflicting or unavailable");
      records.push(row);
      return String(records.length);
    },
    status: async (id,s) => status.push({id,s}),
  };
  const services = {
    now: () => now,
    verify: async () => options.verify !== false,
    getStore: async () => store,
    getSender: async () => async (mail) => {
      if (options.failOwner && mail.to_email[0]===OWNER) throw new Error("unknown");
      if (options.failAck && mail.to_email[0]!==OWNER) throw new Error("unknown");
      mails.push(mail);
    },
  };
  return {records,mails,status,services};
}
test("valid inquiry reserves once, owner gets escaped message and visitor fixed thank-you", async () => {
  const f = fixture();
  const result = await handleContact(request({...payload,message:"<script>bad</script>\nSynthetic only."}), f.services, config);
  assert.equal(result.status,200);
  assert.equal(f.records.length,1);
  assert.equal(f.mails.length,2);
  assert.deepEqual(f.mails[0].to_email,[OWNER]);
  assert.deepEqual(f.mails[0].reply_to,[payload.email]);
  assert.match(f.mails[0].content,/&lt;script&gt;/);
  assert.doesNotMatch(f.mails[0].content,/<script>/);
  assert.equal(f.mails[1].from_email,OWNER);
  assert.deepEqual(f.mails[1].to_email,[payload.email]);
  assert.doesNotMatch(f.mails[1].content,/bad|Example Visitor|script/);
  assert.equal(f.status.at(-1).s,"accepted");
  assert.doesNotMatch(JSON.stringify(f.records),/mock-token|turnstile/);
});
test("rejects extra fields, multiple/header recipients, honeypot, controls, missing/capped data", async () => {
  for (const p of [
    {...payload,to_email:"victim@example.invalid"},
    {...payload,email:"a@example.invalid,b@example.invalid"},
    {...payload,email:"a@example.invalid\r\nBcc:b@example.invalid"},
    {...payload,email:".a@example.invalid"},
    {...payload,email:"a..b@example.invalid"},
    {...payload,name:"a\r\nb"},
    {...payload,message:"this is a test.\u0000not acceptable"},
    {...payload,_gotcha:"spam"}, {...payload,message:"short"},
    {...payload,message:"x".repeat(4001)}, {...payload,"cf-turnstile-response":""},
  ]) {
    const f = fixture();
    assert.equal((await handleContact(request(p),f.services,config)).status,400);
    assert.equal(f.records.length,0);
    assert.equal(f.mails.length,0);
  }
});
test("disabled, forbidden origin, wrong verb/content type and oversized body do not touch storage",async()=>{
  const f = fixture();
  assert.equal((await handleContact(request(),f.services,{...config,enabled:false})).status,503);
  assert.equal((await handleContact({...request(),origin:"https://example.invalid"},f.services,config)).status,403);
  assert.equal((await handleContact({...request(),method:"GET"},f.services,config)).status,405);
  assert.equal((await handleContact({...request(),contentType:"text/html"},f.services,config)).status,415);
  assert.equal((await handleContact({...request(),body:"x".repeat(MAX_BYTES+1)},f.services,config)).status,413);
  assert.equal(f.records.length,0);
});
test("Turnstile accepts only verified expected hostname/action; failure does not reserve", async()=>{
  const good = async()=>({ok:true,json:async()=>({success:true,hostname:"jxcks.dev",action:"portfolio_contact"})});
  assert.equal(await verifyTurnstile("mock-token","mock-secret",good),true);
  for(const data of [
    {success:false,hostname:"jxcks.dev",action:"portfolio_contact"},
    {success:true,hostname:"example.invalid",action:"portfolio_contact"},
    {success:true,hostname:"jxcks.dev",action:"unrelated"},
  ]) assert.equal(await verifyTurnstile("mock-token","mock-secret",async()=>({ok:true,json:async()=>data})),false);
  const f = fixture({verify:false});
  assert.equal((await handleContact(request(),f.services,config)).status,403);
  assert.equal(f.records.length,0);
});
test("same recipient/day cannot resend, including concurrent requests", async()=>{
  const f = fixture();
  const results=await Promise.all([handleContact(request(),f.services,config),handleContact(request({...payload,email:"VISITOR@example.invalid",message:"Synthetic other same-address inquiry"}),f.services,config)]);
  assert.equal(results.filter(x=>x.status===200).length,1);
  assert.equal(f.records.length,1); assert.equal(f.mails.length,2);
  assert.equal((await handleContact(request(),f.services,config)).status,503);
  assert.equal(f.mails.length,2);
});
test("monthly quota enforces at most 40 reserved submissions / 80 outbound emails even across names",async()=>{
  const f=fixture();
  for(let i=0;i<40;i++) assert.equal((await handleContact(request({...payload,email:"visitor"+i+"@example.invalid"}),f.services,config)).status,200);
  assert.equal((await handleContact(request({...payload,email:"next@example.invalid"}),f.services,config)).status,429);
  assert.equal(f.records.length,40);assert.equal(f.mails.length,80);
});
test("unknown reservation, owner delivery, and acknowledgement do not blindly retry", async()=>{
  const db=fixture({storeError:true});
  assert.equal((await handleContact(request(),db.services,config)).status,503);
  assert.equal(db.mails.length,0);
  const owner=fixture({failOwner:true});
  assert.equal((await handleContact(request(),owner.services,config)).status,503);
  assert.equal(owner.records.length,1);assert.equal(owner.mails.length,0);assert.equal(owner.status.at(-1).s,"owner_unknown");
  const ack=fixture({failAck:true});
  const result=await handleContact(request(),ack.services,config);
  assert.equal(result.status,202);assert.equal(result.body.acknowledgement,"unconfirmed");assert.equal(ack.mails.length,1);
  assert.equal(ack.status.at(-1).s,"ack_unknown");
  assert.equal((await handleContact(request(),ack.services,config)).status,503);
  assert.equal(ack.mails.length,1);
});
test("real datastore adapter uses one insert with both keys, calendar-derived query and validates receipt",async()=>{
  let query,inserted,updated;
  const store=makeStore({table:(name)=>({insertRow:async(row)=>{inserted=row;return {ROWID:"123"};},updateRow:async(row)=>{updated=row;}}),executeZCQLQuery:async(q)=>{query=q;return [{ContactIntake:{BudgetSlot:"2026-12:2"}}];}});
  assert.deepEqual(await store.slots("2026-12"),["2026-12:2"]);
  assert.match(query,/BudgetMonth = '2026-12' LIMIT 40/);
  await assert.rejects(store.slots("' OR 1=1"));
  const row={BudgetSlot:"2026-12:1",DedupKey:"digest"};
  assert.equal(await store.reserve(row),"123");assert.deepEqual(inserted,row);
  await store.status("123","accepted");assert.deepEqual(updated,{ROWID:"123",State:"accepted"});
});
function mockHttp(method,origin,body,contentType="application/json") {
  const req=Readable.from(body ? [Buffer.from(body)] : []);
  req.method=method;
  req.headers={origin,"content-type":contentType};
  const headers={}; let ended;
  const res={setHeader:(key,value)=>headers[key]=value,end:value=>{ended=value;},statusCode:0};
  return {req,res,headers,read:()=>ended===undefined?null:JSON.parse(ended)};
}
test("HTTP function entry point is disabled by default then accepts bounded stream in explicit mock mode",async()=>{
  const f=fixture();
  let http=mockHttp("POST",ORIGIN,JSON.stringify(payload));
  await buildHandler(()=>f.services,{})(http.req,http.res);
  assert.equal(http.res.statusCode,503);assert.equal(f.records.length,0);
  const env={CONTACT_INTEGRATION_ENABLED:"yes",CONTACT_TURNSTILE_SECRET:"mock-only",CONTACT_DEDUPE_SECRET:"x".repeat(32)};
  http=mockHttp("OPTIONS",ORIGIN);
  await buildHandler(()=>f.services,env)(http.req,http.res);
  assert.equal(http.res.statusCode,204);
  assert.equal(http.headers["Access-Control-Allow-Origin"],ORIGIN);
  http=mockHttp("POST","https://example.invalid",JSON.stringify(payload));
  await buildHandler(()=>f.services,env)(http.req,http.res);
  assert.equal(http.res.statusCode,403);assert.equal(http.headers["Access-Control-Allow-Origin"],undefined);
  http=mockHttp("POST",ORIGIN,JSON.stringify(payload));
  await buildHandler(()=>f.services,env)(http.req,http.res);
  assert.equal(http.res.statusCode,200);assert.equal(http.read().ok,true);assert.equal(f.mails.length,2);
  assert.equal(http.headers["Cache-Control"],"no-store");
});
