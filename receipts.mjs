import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import path from 'node:path';
const [cli,mcp,config,out] = process.argv.slice(2);
if (!out) throw Error('Usage: node receipts.mjs CLI_PATH MCP_PATH CONFIG OUTPUT_DIR');
mkdirSync(out,{recursive:true});
const pack=path.resolve(path.dirname(new URL(import.meta.url).pathname),'proof/skills.v5');
const p=spawn(mcp,['--config',config],{stdio:['pipe','pipe','inherit']});
let seq=0;const pending=new Map();
createInterface({input:p.stdout}).on('line',line=>{
 const m=JSON.parse(line); if(pending.has(m.id)){const cb=pending.get(m.id);pending.delete(m.id);cb(m);}
});
const send=(method,params)=>new Promise((resolve,reject)=>{
 const id=++seq; const timeout=setTimeout(()=>reject(new Error('MCP timeout '+method)),15000);
 pending.set(id,m=>{clearTimeout(timeout);m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result);});
 p.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n');
});
try {
 await send('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'release-review-demo',version:'1.0.0'}});
 p.stdin.write(JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})+'\n');
 const cases=[['R01','stale evidence observed build'],['R02','critical failure failed critical'],['R03','required block blocked unknown'],['R04','limited waiver expiration'],['R05','readiness human release review']];
 for (const [rule,query] of cases) {
   const r=await send('tools/call',{name:'knolo_search',arguments:{query,imageIds:['skills']}});
   assert.notEqual(r.isError,true);
   const hit=r.structuredContent.hits[0];
   assert.ok(hit,rule+' requires retrieval');
   const loaded=await send('tools/call',{name:'knolo_get',arguments:{imageId:hit.imageId,objectId:hit.objectId,stateRoot:hit.stateRoot}});
   assert.notEqual(loaded.isError,true);
   assert.match(loaded.structuredContent.content,new RegExp(rule));
   const receipt=r.structuredContent.receipts[0];
   const dest=path.resolve(out,rule+'.receipt.json');
   execFileSync(cli,['receipt','export',receipt.receiptId,'--config',config,'--out',dest,'--redact']);
   const verified=execFileSync(cli,['receipt','verify',dest,'--pack',pack],{encoding:'utf8'});
   const cited=execFileSync(cli,['receipt','cite',dest,'--pack',pack],{encoding:'utf8'});
   assert.equal(JSON.parse(verified).ok,true);
   writeFileSync(path.resolve(out,rule+'.verify.json'),verified);
   writeFileSync(path.resolve(out,rule+'.cite.json'),cited);
   console.log(rule,receipt.receiptId,'verified','cited');
 }
} finally { p.kill(); }
