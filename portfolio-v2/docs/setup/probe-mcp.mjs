import {createRequire} from 'node:module';
import {mkdir, stat, writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
const require=createRequire(path.join(root,'.tools/agent/package.json'));
const {Client}=require('@modelcontextprotocol/sdk/client/index.js');
const {StdioClientTransport}=require('@modelcontextprotocol/sdk/client/stdio.js');
const {StreamableHTTPClientTransport}=require('@modelcontextprotocol/sdk/client/streamableHttp.js');
const bins=path.join(root,'.tools/agent/node_modules/.bin');
const out=path.join(root,'.research/verification');
await mkdir(out,{recursive:true});
const term=(r)=> JSON.stringify(r.content??r).slice(0,1800).replaceAll(root,'<workspace>');
const check=(r)=>{if(r.isError) throw Error(term(r)); return r;};
const summary={};
async function run(name,transport,probe){
 const c=new Client({name:'portfolio-v2-bootstrap',version:'1.0.0'},{capabilities:{}});
 try{await c.connect(transport); const listed=await c.listTools(); const notes=await probe(c,listed.tools); summary[name]={status:Object.entries(notes).some(([k,v])=>typeof v==='string'&&v.startsWith('blocked:'))?'partial':'passed',tools:listed.tools.length,server:c.getServerVersion(),notes};}
 catch(e){summary[name]={status:'blocked',reason:String(e).slice(0,700).replaceAll(root,'<workspace>')};}
 finally{await c.close().catch(()=>{});}
 console.log(name,JSON.stringify(summary[name]));
}
const chosen=process.argv[2]??'all';
const homeURL=process.env.PORTFOLIO_SMOKE_URL??'http://127.0.0.1:4322/smoke';
const browser=process.env.PORTFOLIO_CHROMIUM??path.join(root,'.cache/browser-fallback/chromium/chromium');
function stdio(bin,args){return new StdioClientTransport({command:path.join(bins,bin),args,cwd:root,stderr:'pipe'});}
if(['all','context7'].includes(chosen)){
 async function look(c){
  const id=check(await c.callTool({name:'resolve-library-id',arguments:{libraryName:'Astro',query:'Astro client:load React island hydration and client:visible'}}));
  const m=JSON.stringify(id);
  const lib=m.match(/\/withastro\/[^\s"\\,)\]]+/)?.[0]??'/withastro/docs';
  const q=check(await c.callTool({name:'query-docs',arguments:{libraryId:lib,query:'Astro client:load hydration React integration client:visible directive'}}));
  const t=JSON.stringify(q);
  if(!/client:(load|visible)|hydration/i.test(t)) throw Error('Response did not contain the requested directive or hydration content');
  return {resolved:lib,query:'Astro React hydration',sample:term(q).slice(0,580)};
 }
 await run('Context7 npm server',stdio('context7-mcp',[]),look);
 if(summary['Context7 npm server'].status!=='passed') await run('Context7 HTTPS',new StreamableHTTPClientTransport(new URL('https://mcp.context7.com/mcp')),look);
}
if(['all','playwright'].includes(chosen)){
 await run('Playwright MCP',stdio('playwright-mcp',['--headless','--isolated','--executable-path',browser,'--output-dir',out]),async(c)=>{
  const nav=check(await c.callTool({name:'browser_navigate',arguments:{url:homeURL}}));
  if(!/localhost|127\.0\.0\.1/.test(term(nav))) throw Error('Navigation did not report local target');
  const shot=check(await c.callTool({name:'browser_take_screenshot',arguments:{type:'png',filename:'playwright-mcp-smoke.png'}}));
  let screenshot='server returned screenshot';
  try{screenshot=(await stat(path.join(out,'playwright-mcp-smoke.png'))).size+' bytes';}catch{}
  return {url:homeURL,screenshot};
 });
}
if(['all','devtools'].includes(chosen)){
 await run('Chrome DevTools MCP',stdio('chrome-devtools-mcp',['--headless','--isolated','--performance-crux=false','--usage-statistics=false','--file-navigations=false','--workspace',out,'--executablePath',browser]),async(c,tools)=>{
  const results={}; const pageTools=new Set(); let activePage;
  const call=async(name,args={})=>{try {const r=check(await c.callTool({name,arguments:pageTools.has(name)?{...args,pageId:activePage}:args}));results[name]=term(r).slice(0,250);return r;}catch(e){results[name]='blocked: '+String(e).slice(0,280);return null;}};
  const nav=await call('new_page',{url:homeURL,isolatedContext:'portfolio-bootstrap'});if(!nav) throw Error(results.new_page);
  const pages=await call('list_pages');
  const text=(pages?.content??nav.content??[]).map(x=>x.text??'').join('\n');
  const target=text.split('\n').find(line=>line.includes(homeURL));
  const pageId=Number(target?.match(/^\s*(\d+):/)?.[1]);
  if(!Number.isInteger(pageId)) throw Error('Could not identify isolated page id from list_pages: '+text.slice(0,290));
  activePage=pageId;
  for (const t of tools) if(t.inputSchema?.properties?.pageId) pageTools.add(t.name);
  await call('list_console_messages');
  await call('list_network_requests');
  await call('evaluate_script',{function:'() => ({ title: document.title, viewport: innerWidth + "x" + innerHeight, webgl: !!document.createElement("canvas").getContext("webgl2") })'});
  await call('take_screenshot',{format:'png',filePath:path.join(out,'chrome-devtools-mcp-smoke.png')});
  if(tools.some(t=>t.name==='performance_start_trace')){
   await call('performance_start_trace',{reload:true,autoStop:true,filePath:path.join(out,'chrome-devtools-trace.json.gz')});
  }
  return results;
 });
}
await writeFile(path.join(out,'mcp-'+chosen+'.json'),JSON.stringify(summary,null,2)+'\n');
