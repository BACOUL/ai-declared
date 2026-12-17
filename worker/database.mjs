import {spawn} from "node:child_process";
// Only fixed, reviewed statements. Arbitrary SQL is never accepted from HTTP.
const STORE="SELECT ad_demo.store_record($1,$2,$3::date,$4,$5,$6,$7) AS document_id";
const LOOKUP="SELECT document_id,issued_date::text,organization,system_name,sha256,status FROM ad_demo.lookup_record($1)";
const RESERVE="SELECT ad_demo.reserve_render() AS allowed";
function callPsql(sql,env){
 return new Promise((resolve,reject)=>{
  const child=spawn("psql",["-X","-qAt","-w","-v","ON_ERROR_STOP=1"],{env,stdio:["pipe","pipe","ignore"]});
  let output="",done=false;
  const finish=(error,result)=>{if(done)return;done=true;clearTimeout(timer);error?reject(error):resolve(result);};
  const timer=setTimeout(()=>{child.kill("SIGKILL");finish(Error("Database timeout"));},10000);
  child.stdout.setEncoding("utf8");child.stdout.on("data",chunk=>{output+=chunk;if(output.length>65536){child.kill("SIGKILL");finish(Error("Database response too large"));}});
  child.on("error",()=>finish(Error("Database unavailable")));child.stdin.on("error",()=>finish(Error("Database unavailable")));
  child.on("close",code=>{if(code!==0)return finish(Error("Database query failed"));try{finish(null,{rows:output.trim().split("\n").filter(Boolean).map(JSON.parse)});}catch{finish(Error("Invalid database response"));}});
  child.stdin.end(sql);
 });
}
export function createPsqlClient(env=process.env){
 // Base64 is an alphabet without SQL quotes. SQL structure and conversion are fixed.
 // Credentials remain in the process environment; neither parameters nor errors are logged.
 return {async query(sql,params=[]){
  const payload=Buffer.from(JSON.stringify(params)).toString("base64");
  if(payload.length>32768)throw Error("Database input too large");
  const prefix="WITH a AS (SELECT convert_from(decode('"+payload+"','base64'),'UTF8')::jsonb AS j) ";
  let command;
  if(sql===STORE&&params.length===7)command=prefix+"SELECT row_to_json(r) FROM (SELECT ad_demo.store_record(j->>0,j->>1,(j->>2)::date,j->>3,j->>4,j->>5,(j->>6)::boolean) AS document_id FROM a) r;";
  else if(sql===LOOKUP&&params.length===1)command=prefix+"SELECT row_to_json(r) FROM (SELECT d.document_id,d.issued_date::text,d.organization,d.system_name,d.sha256,d.status FROM a CROSS JOIN LATERAL ad_demo.lookup_record(j->>0) d) r;";
  else if(sql===RESERVE&&params.length===0)command="SELECT row_to_json(r) FROM (SELECT ad_demo.reserve_render() AS allowed) r;";
  else throw Error("Unsupported database operation");
  return callPsql(command,env);
 }};
}
export async function reserveRender(client){const r=await client.query(RESERVE);return r.rows[0]?.allowed===true;}
