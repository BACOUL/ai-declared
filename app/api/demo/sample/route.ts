import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {buildDraft} from "../../../_lib/document-renderer.mjs";
import {sampleAnswers,sampleIdentity} from "../../../../scripts/sample-document.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){
 try{
 const logoDataUrl="data:image/png;base64,"+(await readFile(resolve("public/logo.png"))).toString("base64");
 const draft=buildDraft({...sampleIdentity,answers:sampleAnswers,logoDataUrl});
 return new Response(draft.html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Content-Security-Policy":"default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});
 }catch{return new Response("Spécimen indisponible.",{status:503,headers:{"Cache-Control":"no-store"}});}
}
