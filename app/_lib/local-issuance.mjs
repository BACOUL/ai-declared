import {readFile,mkdtemp,writeFile,rm,mkdir,readdir,stat} from "node:fs/promises";
import {resolve,join} from "node:path";
import {tmpdir} from "node:os";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {newToken,verificationUrl,demoRecord,lookupDemo,TOKEN_PATTERN} from "./verification.mjs";
import {buildDraft} from "./document-renderer.mjs";
import {validateIdentity} from "./identity.mjs";
const exec=promisify(execFile);
const LIMIT=5*1024*1024, TTL=60*60*1000;
const directory=()=>resolve(process.cwd(),"artifacts/ai-declared/local-registry");
let busy=false;
export function localDemoAllowed(env=process.env){return env.NODE_ENV==="development"&&env.AI_DECLARED_LOCAL_DEMO==="1";}
export async function lookupLocal(token){
 if(!TOKEN_PATTERN.test(token))return null;
 const p=join(directory(),token+".json");
 try{const s=await stat(p);if(Date.now()-s.mtimeMs>TTL){await rm(p,{force:true});return null;}return lookupDemo(JSON.parse(await readFile(p,"utf8")),token);}catch(e){if(e.code==="ENOENT")return null;throw e;}
}
export async function issueLocalDemo(input,{chrome=process.env.CHROME_BIN||"chromium",now=new Date()}={}){
 if(!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).some(k=>!["answers","identity","declaredMeasures"].includes(k)))throw Error("Dossier invalide");
 const identity=validateIdentity(input.identity);
 // Explicit fictional marker required; no production identity or issuance path.
 if(!/ficti(?:f|ve)/i.test(identity.organization)||!/ficti(?:f|ve)/i.test(identity.declarant))throw Error("Indiquez une organisation et un déclarant fictifs");
 if(busy)throw Error("Une génération de test est déjà en cours");
 busy=true;
 let work;
 try{
  const dir=directory();await mkdir(dir,{recursive:true,mode:0o700});
  const entries=(await readdir(dir)).filter(n=>/^[a-f0-9]{48}\.json$/.test(n));
  let active=0;for(const name of entries){const p=join(dir,name);try{const s=await stat(p);if(Date.now()-s.mtimeMs>TTL)await rm(p,{force:true});else active++;}catch(e){if(e.code!=="ENOENT")throw e;}}
  if(active>=30)throw Error("Limite de démonstrations locales atteinte");
  work=await mkdtemp(join(tmpdir(),"ad-local-"));
  const token=newToken(),documentId="AD-DEMO-"+token.slice(0,20).toUpperCase(),issuedDate=now.toISOString().slice(0,10);
  const url=verificationUrl("http://localhost:3000",token);
  const qr=join(work,"qr.png");await exec("qrencode",["-o",qr,"-s","6","-m","4",url],{timeout:10000});
  const logoDataUrl="data:image/png;base64,"+(await readFile(resolve("public/logo.png"))).toString("base64");
  const draft=buildDraft({...identity,answers:input.answers,declaredMeasures:input.declaredMeasures,documentId,issuedDate,logoDataUrl,verificationDemo:{url,qrDataUrl:"data:image/png;base64,"+(await readFile(qr)).toString("base64")}});
  async function render(name,html,expected){
   const hp=join(work,name+".html"),pp=join(work,name+".pdf");
   await writeFile(hp,html,{mode:0o600});
   await exec(chrome,["--headless","--disable-gpu","--disable-background-networking","--disable-component-update","--no-first-run","--no-pdf-header-footer","--user-data-dir="+join(work,"chrome-"+name),"--host-resolver-rules=MAP * ~NOTFOUND","--print-to-pdf="+pp,"file://"+hp],{timeout:45000,maxBuffer:1024*1024});
   const info=await exec("pdfinfo",[pp],{timeout:5000});
   if(Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1])!==expected)throw Error("Pagination de démonstration non conforme");
   const pdf=await readFile(pp);if(pdf.length<10000||pdf.length>LIMIT)throw Error("Taille de PDF inattendue");
   return pdf;
  }
  const pdf=await render("declaration",draft.html,draft.pageCount),annex=await render("annexe",draft.annexHtml,draft.annexPageCount);
  const record=demoRecord({...identity,token,documentId,issuedDate,pdfBytes:pdf});
  // Only fictional metadata, not the private PDFs or full input. Expire after one hour.
  await writeFile(join(dir,token+".json"),JSON.stringify(record),{flag:"wx",mode:0o600});
  return {documentId,token,verificationUrl:url,pdf:pdf.toString("base64"),annex:annex.toString("base64")};
 }finally{busy=false;if(work)await rm(work,{recursive:true,force:true});}
}
