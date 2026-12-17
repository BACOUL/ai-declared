import {readFile,mkdtemp,writeFile,rm} from "node:fs/promises";
import {resolve,join} from "node:path";
import {tmpdir} from "node:os";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {issueDemo} from "../app/_lib/demo-issuance.mjs";
const exec=promisify(execFile);
export async function renderFixture(input,{origin,registry,chrome=process.env.CHROME_BIN||"chromium"}){
 const work=await mkdtemp(join(tmpdir(),"ad-worker-"));
 try{
  const logoDataUrl="data:image/png;base64,"+(await readFile(resolve("public/logo.png"))).toString("base64");
  return await issueDemo(input,{origin,logoDataUrl,
   async makeQr(url){
    const path=join(work,"qr.png");await exec("qrencode",["-o",path,"-s","6","-m","4",url],{timeout:10000});
    return "data:image/png;base64,"+(await readFile(path)).toString("base64");
   },
   async render({name,html}){
    const hp=join(work,name+".html"),pp=join(work,name+".pdf");
    await writeFile(hp,html,{mode:0o600});
    // Browser sandbox must remain enabled. The deployment must support it.
    // No DB credentials or API token inherited by the browser.
    const env={PATH:process.env.PATH||"/usr/bin:/bin",HOME:work,TMPDIR:work,LANG:"C.UTF-8"};
    await exec(chrome,["--headless","--disable-gpu","--disable-background-networking","--disable-component-update","--no-first-run","--no-pdf-header-footer","--user-data-dir="+join(work,"chrome-"+name),"--host-resolver-rules=MAP * ~NOTFOUND","--print-to-pdf="+pp,"file://"+hp],{env,timeout:45000,maxBuffer:1024*1024});
    const info=await exec("pdfinfo",[pp],{env,timeout:5000});
    return {pdf:await readFile(pp),pages:Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1])};
   },
   store:record=>registry.store(record,{consent:true})
  });
 }finally{await rm(work,{recursive:true,force:true});}
}
