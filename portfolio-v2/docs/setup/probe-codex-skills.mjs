import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createInterface} from 'node:readline';
const root=process.cwd();
const dir=path.join(root,'.research/verification');
const home=path.join(root,'.tools/codex-discovery-home');
await mkdir(home,{recursive:true});
await mkdir(dir,{recursive:true});
const child=spawn('codex',['app-server','--listen','stdio://'],{cwd:root,env:{...process.env,CODEX_HOME:home},stdio:['pipe','pipe','pipe']});
const rl=createInterface({input:child.stdout});
const replies=new Map();
let errors='';
child.stderr.on('data',x=>{errors+=x.toString()});
rl.on('line',line=>{let x;try{x=JSON.parse(line)}catch{return}if(x.id!==undefined)replies.get(x.id)?.(x)});
function call(method, params, id){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error(method+' timed out')),12000);
  child.once('exit',(code)=>{clearTimeout(timer);reject(new Error('Codex process exited '+code));});
  replies.set(id,(x)=>{clearTimeout(timer);x.error?reject(new Error(JSON.stringify(x.error))):resolve(x);});
  child.stdin.write(JSON.stringify({method,params,id})+'\n');
 })
}
try{
 await call('initialize',{clientInfo:{name:'portfolio-bootstrap',title:'Portfolio Bootstrap',version:'1.0.0'}},1);
 child.stdin.write(JSON.stringify({method:'initialized'})+'\n');
 const result=await call('skills/list',{cwds:[root],forceReload:true},2);
 const local=result.result.data.flatMap(x=>x.skills.filter(i=>i.path.startsWith(path.join(root,'.agents/skills'))).map(i=>({name:i.name,path:path.relative(root,i.path),enabled:i.enabled})));
 const info={count:local.length,skills:local,errors:result.result.data.flatMap(x=>x.errors??[])};
 await writeFile(path.join(dir,'codex-skills.json'),JSON.stringify(info,null,2)+'\n');
 console.log('Codex skills/list:',JSON.stringify(info));
}catch(e){console.log(String(e));process.exitCode=1}
finally{child.kill();await writeFile(path.join(dir,'codex-app-server.stderr'),errors);}
