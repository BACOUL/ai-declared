import {createServer} from "node:http";
import {timingSafeEqual} from "node:crypto";
import {pathToFileURL} from "node:url";
import {createPsqlClient,reserveRender} from "./database.mjs";
import {renderFixture} from "./render.mjs";
import {createDemoRegistry} from "../app/_lib/demo-registry.mjs";
import {IDENTITY_FIELDS} from "../app/_lib/identity.mjs";
import {sampleAnswers,sampleIdentity} from "../scripts/sample-document.mjs";
import {TOKEN_PATTERN,verificationUrl} from "../app/_lib/verification.mjs";
const fixture={identity:Object.fromEntries([...IDENTITY_FIELDS.map(f=>[f.key,sampleIdentity[f.key]]),["authorized",true],["confirmed",true]]),answers:sampleAnswers,declaredMeasures:sampleIdentity.declaredMeasures};
function respond(res,status,body){if(res.destroyed)return;res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex, nofollow","referrer-policy":"no-referrer"});res.end(JSON.stringify(body));}
function authorized(header,secret){if(typeof header!=="string")return false;const a=Buffer.from(header),b=Buffer.from("Bearer "+secret);return a.length===b.length&&timingSafeEqual(a,b);}
async function body(req){if((req.headers["content-type"]||"").split(";")[0]!=="application/json")throw Error("content type");let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>2048)throw Error("body limit");chunks.push(chunk);}const result=JSON.parse(Buffer.concat(chunks).toString("utf8"));if(!result||typeof result!=="object"||Array.isArray(result))throw Error("body");return result;}
export function createWorker({secret,origin,registry,reserve,render}){
 if(typeof secret!=="string"||! /^[A-Za-z0-9_-]{32,128}$/.test(secret))throw Error("Demo worker secret required");
 if(typeof origin!=="string"||!origin.startsWith("https://"))throw Error("HTTPS verification origin required");
 verificationUrl(origin,"a".repeat(48));
 let busy=false;
 const server=createServer(async(req,res)=>{
  if(req.method==="GET"&&req.url==="/health")return respond(res,200,{status:"ok",mode:"fictional-demo"});
  if(!authorized(req.headers.authorization,secret))return respond(res,401,{error:"Unauthorized"});
  if(req.method!=="POST"||!["/issue","/lookup"].includes(req.url))return respond(res,404,{error:"Not found"});
  let input;try{input=await body(req);}catch{return respond(res,400,{error:"Invalid request"});}
  if(req.url==="/lookup"){
   if(Object.keys(input).length!==1||typeof input.ref!=="string"||!TOKEN_PATTERN.test(input.ref))return respond(res,400,{error:"Invalid reference"});
   try{const record=await registry.lookup(input.ref);return respond(res,record?200:404,record||{status:"not_found"});}catch{return respond(res,503,{status:"unavailable"});}
  }
  if(Object.keys(input).length!==2||input.scenario!=="assistant-web"||input.consent!==true)return respond(res,400,{error:"Fictional scenario and consent required"});
  if(busy)return respond(res,429,{error:"Rendering busy"});
  busy=true;
  try{
   if(!await reserve())return respond(res,429,{error:"Demo quota reached"});
   const result=await render(fixture,{origin,registry});return respond(res,200,result);
  }catch{return respond(res,503,{error:"Demo generation unavailable"});}finally{busy=false;}
 });
 server.requestTimeout=15000;server.headersTimeout=10000;
 return server;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.env.AI_DECLARED_WORKER_DEMO!=="1")throw Error("Worker disabled");
 const client=createPsqlClient(),registry=createDemoRegistry(client);
 const server=createWorker({secret:process.env.AD_DEMO_WORKER_SECRET,origin:process.env.AD_DEMO_VERIFICATION_ORIGIN,registry,reserve:()=>reserveRender(client),render:renderFixture});
 server.listen(Number(process.env.PORT||8080),"0.0.0.0");
}
