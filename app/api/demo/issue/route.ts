import {issueLocalDemo,localDemoAllowed} from "../../../_lib/local-issuance.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"};
const respond=(body:unknown,status:number)=>Response.json(body,{status,headers});
export async function GET(){return respond({enabled:localDemoAllowed(),mode:localDemoAllowed()?"local":"disabled"},200);}
export async function POST(request:Request){
 // Opt-in local development only. No public generation endpoint in Preview or production.
 if(!localDemoAllowed())return respond({error:"Génération locale désactivée sur cet environnement."},503);
 if(request.headers.get("origin")!=="http://localhost:3000"||request.headers.get("host")!=="localhost:3000")return respond({error:"Origine locale requise."},403);
 if(!request.headers.get("content-type")?.startsWith("application/json")||!request.body)return respond({error:"JSON requis."},415);
 const reader=request.body.getReader();const chunks:Uint8Array[]=[];let total=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>32768){await reader.cancel();return respond({error:"Dossier trop volumineux."},413);}chunks.push(value);}
 const input=JSON.parse(Buffer.concat(chunks).toString("utf8"));return respond(await issueLocalDemo(input),200);
 }catch{return respond({error:"Dossier non généré : vérifiez les données fictives, les obligations et la pagination. Le moteur de rendu local doit être disponible."},422);}
}
