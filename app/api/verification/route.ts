import {lookupLocal,localDemoAllowed} from "../../_lib/local-issuance.mjs";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {lookupDemo,TOKEN_PATTERN} from "../../_lib/verification.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"};
export async function GET(request:Request){
 // Local demonstration only. Never read arbitrary paths or live customer data.
 if(process.env.NODE_ENV!=="development")return Response.json({status:"unavailable"},{status:503,headers});
 const token=new URL(request.url).searchParams.get("ref")||"";
 if(!TOKEN_PATTERN.test(token))return Response.json({status:"not_found"},{status:404,headers});
 try{const local=localDemoAllowed()?await lookupLocal(token):null;if(local)return Response.json(local,{headers});const record=JSON.parse(await readFile(resolve("artifacts/ai-declared/verification-demo.json"),"utf8"));const result=lookupDemo(record,token);if(!result)return Response.json({status:"not_found"},{status:404,headers});return Response.json(result,{headers});}catch(error){if((error as NodeJS.ErrnoException).code==="ENOENT")return Response.json({status:"not_found"},{status:404,headers});return Response.json({status:"unavailable"},{status:503,headers});}
}
