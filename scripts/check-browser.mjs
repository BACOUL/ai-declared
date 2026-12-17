import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
import {mkdir,readFile} from "node:fs/promises";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.AD_BROWSER_MODULE);
const origin="http://127.0.0.1:3000";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","3000"],{stdio:"inherit"});
const dir="artifacts/browser";
await mkdir(dir,{recursive:true});
let browser;
async function checkPreview(page){const image=page.locator('img[src="/specimens/declaration-preview.webp"]');await image.scrollIntoViewIfNeeded();await image.waitFor({state:"visible"});await page.waitForFunction(()=>{const img=document.querySelector('img[src="/specimens/declaration-preview.webp"]');return img instanceof HTMLImageElement&&img.complete&&img.naturalWidth>500&&img.getBoundingClientRect().width>100;});assert.ok(await page.getByRole("link",{name:/Télécharger la déclaration PDF/}).isVisible());}
try{
 let ready=false;for(let i=0;i<60;i++){try{if((await fetch(origin)).ok){ready=true;break}}catch{}await delay(1000)}assert.ok(ready);
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
 const paths=["/fr","/fr/product","/fr/reglementation","/fr/methodologie","/fr/compliance","/fr/pricing","/fr/faq","/fr/about","/fr/contact","/fr/legal","/fr/privacy","/fr/cookies","/fr/data-processing","/fr/terms","/fr/diagnostic","/verification","/verify"];
 for(const width of [360,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500});
  const errors=[];page.on("pageerror",e=>errors.push(String(e)));
  for(const path of paths){
   const response=await page.goto(origin+path);assert.equal(response.status(),200);
   await page.locator("main").waitFor();
   await page.evaluate(()=>document.fonts.ready);
   const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));
   assert.ok(dimensions.scroll<=dimensions.width+2,`Débordement ${width}px ${path}: ${JSON.stringify(dimensions)}`);
   assert.equal(await page.locator("main").count(),1,`main unique ${path}`);
   assert.equal(await page.locator("h1").count(),1,`h1 unique ${path}`);
   if(path==="/fr/diagnostic" || path==="/fr/faq"){
    assert.match(await page.title(),/AI Act/);
    assert.match(await page.locator('meta[name="robots"]').first().getAttribute('content')||'',/noindex/);
    assert.match(await page.locator('meta[name="description"]').first().getAttribute('content')||'',/gratuit/);
   }
   if(path==="/fr/pricing"){
    assert.equal(await page.locator("[data-plan]").count(),3);
    const pro=page.locator('[data-plan="professional"]');
    assert.match(await pro.innerText(),/19,90.*par mois/);
    assert.match(await pro.innerText(),/Tarif proposé, à valider/);
    assert.equal(await pro.locator("button,a,form").count(),0);
    const preview=page.locator('[aria-labelledby="history-title"]');
    const language=preview.locator("select").first(), system=preview.locator("select").last();
    const dates=()=>preview.locator("time").evaluateAll(nodes=>nodes.map(n=>n.dateTime));
    for(const [lang,archive,empty] of [["fr","Archivé","Aucune version"],["en","Archived","No versions"],["de","Archiviert","Für dieses System"]]){
     await language.selectOption(lang);
     await page.locator('[aria-labelledby="history-title"][lang="'+lang+'"]').waitFor();
     assert.deepEqual(await dates(),["2026-12-15","2026-12-08"]);
     await preview.getByRole("button").click();
     assert.deepEqual(await dates(),["2026-12-15","2026-12-08","2026-12-01"]);
     await system.selectOption("1");
     await preview.getByText(archive,{exact:true}).waitFor();
     assert.deepEqual(await dates(),["2026-11-18"]);
     await system.selectOption("2");
     await preview.getByText(empty).waitFor();
     assert.deepEqual(await dates(),[]);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
     await system.selectOption("0");
     assert.deepEqual(await preview.locator("li span").allTextContents(),["FR","EN"]);
     const noSystems=preview.getByRole("checkbox");
     await noSystems.check();
     await preview.getByText(({fr:"Aucun système accessible",en:"No systems available",de:"Für dieses Konto"})[lang]).waitFor();
     assert.equal(await preview.locator("select").count(),1);
     assert.deepEqual(await dates(),[]);
     assert.equal(await preview.getByRole("button").count(),0);
     await noSystems.uncheck();
     assert.deepEqual(await dates(),["2026-12-15","2026-12-08"]);
    }
    assert.match(await page.locator('[data-plan="essential"]').innerText(),/89 € HT.*achat unique/);
   }
  }
  await page.goto(origin+"/verify?id=AD-DEMO-TEST-1");
  assert.ok(await page.getByText("AD-DEMO-TEST-1",{exact:true}).isVisible());
  assert.ok(await page.getByText("Le QR code ne prouve pas", {exact:false}).isVisible());
  await page.goto(origin+"/fr");
  await page.screenshot({path:dir+"/before-menu-"+width+".png",fullPage:true,animations:"disabled"});
  if(width<1280){
   const button=page.locator('button[aria-controls="mobile-navigation"]');
   assert.equal(await button.count(),1);
   await button.waitFor({state:"visible"});
   assert.equal(await button.getAttribute("aria-label"),"Ouvrir le menu");
   assert.equal(await button.getAttribute("aria-expanded"),"false");
   await button.click();
   await page.waitForFunction(()=>document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute("aria-expanded")==="true");
   assert.equal(await button.getAttribute("aria-label"),"Fermer le menu");
   assert.ok(await page.getByRole("navigation",{name:"Navigation mobile"}).isVisible());
   await page.keyboard.press("Escape");
   await page.waitForFunction(()=>document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute("aria-expanded")==="false");
   assert.equal(await button.getAttribute("aria-label"),"Ouvrir le menu");
   assert.equal(await page.getByRole("navigation",{name:"Navigation mobile"}).count(),0);
   assert.ok(await button.evaluate(e=>document.activeElement===e));
   await button.click();
   await page.getByRole("navigation",{name:"Navigation mobile"}).getByRole("link",{name:"La déclaration",exact:true}).click();
   await page.waitForURL("**/fr/product");
   await page.waitForFunction(()=>document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute("aria-expanded")==="false");
   await page.goto(origin+"/fr");
  }
  await checkPreview(page);
  await page.screenshot({path:dir+"/home-"+width+".png",fullPage:true,animations:"disabled"});
  await page.goto(origin+"/fr/product");
  await checkPreview(page);
  const appendix=page.getByRole("link",{name:/Télécharger l’annexe PDF fictive/});assert.ok(await appendix.isVisible());
  await page.screenshot({path:dir+"/product-"+width+".png",fullPage:true,animations:"disabled"});
  assert.equal(errors.length,0,errors.join("\n"));
  console.log("Recette navigateur "+width+"px : OK");
  await page.close();
 }
 // Verify the commercial transition in both eligible and excluded cases.
 const journey=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const journeyErrors=[];const submissions=[];
 journey.on("pageerror",error=>journeyErrors.push(String(error)));
 journey.on("request",request=>{if(request.method()==="POST")submissions.push(new URL(request.url()).pathname);});
 await journey.goto(origin+"/fr/diagnostic");
 await journey.locator("details:has(#usage-note) summary").click();
 for(const [lang,note,count,word] of [
  ["fr","Chatbot et images",2,"assistant"],["de","Bewerbung",1,"Bewerber"],
  ["fr","Chatbot sans images",1,"assistant"],["en","No chatbot",1,"task"],
  ["de","Kein Chatbot, aber Bilder",1,"Inhalte"],["en","unknown",1,"task"],["fr","recrutement",1,"candidats"]
 ]){
  await journey.locator("#diagnostic-language").selectOption(lang);
  await journey.locator("#usage-note").fill(note);
  await journey.locator("#usage-suggest").click();
  assert.equal(await journey.locator("#usage-prompts li").count(),count);
  assert.ok((await journey.locator("#usage-prompts").innerText()).includes(word));
  assert.equal(await journey.locator('input[type="radio"]:checked').count(),0);
  await journey.locator("#usage-clear").click();
  assert.equal(await journey.locator("#usage-note").inputValue(),"");
  assert.equal(await journey.locator("#usage-prompts li").count(),0);
 }
 const topics=journey.locator("#usage-topics input");
 const prompts=journey.locator("#usage-prompts");
 const clarification=journey.locator("#usage-context");
 for(const [lang,human,retired] of [
  ["fr","L’assistant est une personne.","Le chatbot n’est plus utilisé."],
  ["en","The assistant is a person.","The chatbot is no longer used."],
  ["de","Der Assistent ist ein Mensch.","Der Chatbot wird nicht mehr verwendet."]
 ]){
  await journey.locator("#diagnostic-language").selectOption(lang);
  for(const [value,note] of [["human",human],["retired",retired]]){
   await journey.locator("#usage-note").fill(note);
   assert.equal(await clarification.inputValue(),"unknown");
   await clarification.selectOption(value);
   await journey.locator("#usage-suggest").click();
   assert.equal(await topics.nth(0).isChecked(),false);
   assert.equal(await prompts.locator("li").count(),1);
   await topics.nth(2).check();
   await clarification.selectOption("active");
   assert.equal(await topics.nth(0).isChecked(),true);
   assert.equal(await topics.nth(2).isChecked(),true);
   await clarification.selectOption(value);
   assert.equal(await topics.nth(2).isChecked(),true);
   await journey.locator("#usage-suggest").click();
   assert.equal(await topics.nth(0).isChecked(),false);
   assert.equal(await topics.nth(2).isChecked(),false);
   assert.equal(await journey.locator('input[type="radio"]:checked').count(),0);
  }
 }
 await journey.locator("#usage-note").fill("Chatbot, images, CV");
 await clarification.selectOption("human");
 await journey.locator("#usage-suggest").click();
 await journey.locator("#diagnostic-language").selectOption("fr");
 assert.equal(await clarification.inputValue(),"human");
 assert.equal(await prompts.locator("li").count(),2);
 assert.equal(await topics.nth(0).isChecked(),false);
 await journey.locator("#usage-clear").click();
 assert.equal(await clarification.count(),0);
 await journey.locator("#usage-note").fill("Chatbot");
 await journey.locator("#usage-suggest").click();
 assert.equal(await topics.count(),3);
 assert.ok(await topics.nth(0).isChecked());
 await topics.nth(0).press("Space");
 assert.match(await prompts.innerText(),/tâche/);
 await topics.nth(2).check();
 assert.match(await prompts.innerText(),/candidats/);
 for(const [lang,word] of [["en","applicants"],["de","Bewerber"],["fr","candidats"]]){
  await journey.locator("#diagnostic-language").selectOption(lang);
  assert.match(await prompts.innerText(),new RegExp(word));
  assert.equal(await topics.nth(0).isChecked(),false);
  assert.equal(await topics.nth(2).isChecked(),true);
  assert.equal(await journey.locator('input[type="radio"]:checked').count(),0);
 }
 await journey.locator("#usage-suggest").click();
 assert.ok(await topics.nth(0).isChecked());
 assert.equal(await topics.nth(2).isChecked(),false);
 await journey.locator("#usage-note").fill("Images");
 assert.equal(await topics.count(),0);
 await journey.locator("#usage-suggest").click();
 assert.ok(await topics.nth(1).isChecked());
 await journey.locator("#usage-clear").click();
 assert.equal(await topics.count(),0);
 assert.deepEqual(submissions,[]);
 await journey.locator("details:has(#usage-note) summary").click();
 const {sampleAnswers,sampleIdentity}=await import("./sample-document.mjs");
 const {nextQuestion,applyAnswer}=await import("../app/_lib/intake.mjs");
 let answers={};
 for(let q=nextQuestion(answers);q;q=nextQuestion(answers)){
  const value=sampleAnswers[q.id];assert.ok(value,"Fixture missing "+q.id);
  console.log("Diagnostic — question "+q.id);
  await journey.locator(`input[name="${q.id}"][value="${value}"]`).check();
  await journey.waitForFunction(()=>!document.querySelector('form button[type="submit"]')?.disabled);
  if(q.id==="scope"){
   const language=journey.locator("#diagnostic-language");
   await language.selectOption("de");
   await journey.getByRole("button",{name:"Weiter",exact:true}).waitFor();
   assert.equal(await journey.locator("main").getAttribute("lang"),"de");
   assert.ok(await journey.locator(`input[name="${q.id}"][value="${value}"]`).isChecked());
   await journey.getByRole("button",{name:"Weiter",exact:true}).click();
   answers=applyAnswer(answers,q.id,value);
   await language.selectOption("en");
   assert.equal(await journey.locator("main").getAttribute("lang"),"en");
   assert.match(await journey.locator("h1").innerText(),/artificial intelligence system/i);
   await language.selectOption("fr");
 }else{
   await journey.getByRole("button",{name:"Continuer",exact:true}).click();answers=applyAnswer(answers,q.id,value);
 }
 }
 for(const [lang,heading,summary,price] of [["en","Your regulatory guidance","Review my answers",/89/],["de","Ihre rechtliche Orientierung","Meine Antworten ansehen",/89/]]){
   await journey.locator("#diagnostic-language").selectOption(lang);
   await journey.getByRole("heading",{name:heading,exact:true}).waitFor();
   assert.equal(await journey.locator("main").getAttribute("lang"),lang);
   assert.ok(await journey.getByRole("button",{name:lang==="en"?/Prepare my declaration/:/Meine Erklärung vorbereiten/}).isVisible());
   assert.match(await journey.locator('[aria-labelledby="offer-title"]').innerText(),price);
   assert.equal(await journey.locator('[aria-labelledby="offer-title"] [role="note"]').count(),0);
   const comparison=journey.getByText(lang==="en"?"Compare plans":"Angebote vergleichen",{exact:true});
   await comparison.click();
   const pro=journey.locator('[data-plan="professional"]');
   assert.ok(await pro.isVisible());
   assert.match(await pro.innerText(),/19[,.]90/);
   assert.match(await pro.innerText(),lang==="en"?/Subscription not available/:/Abonnement nicht verfügbar/);
   assert.equal(await pro.locator("button,a,form").count(),0);
   await comparison.click();
   await journey.getByText(summary,{exact:true}).click();
   assert.ok(await journey.locator("main details dl dt").count()>0);
   await journey.getByText(summary,{exact:true}).click();
   const dimensions=await journey.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth}));
   assert.ok(dimensions.scroll<=dimensions.width+2,"Overflow in "+lang);
   await journey.screenshot({path:dir+"/diagnostic-"+lang+"-mobile.png",fullPage:true,animations:"disabled"});
 }
 await journey.locator("#diagnostic-language").selectOption("fr");
 const compareFr=journey.getByText("Comparer les formules",{exact:true});await compareFr.click();
 assert.match(await journey.locator('[data-plan="professional"]').innerText(),/Abonnement non disponible/);
 await compareFr.click();
 const offer=journey.getByRole("button",{name:/Préparer ma déclaration — 89 € HT/});await offer.waitFor();await offer.click();
 await journey.locator("#diagnostic-language").selectOption("en");
 await journey.getByRole("button",{name:"Fill with a fictitious company"}).click();
 const company=journey.getByLabel("Company name",{exact:true});
 const initial=await company.inputValue();assert.ok(initial);
 await journey.locator("#diagnostic-language").selectOption("de");
 assert.equal(await journey.getByLabel("Name des Unternehmens",{exact:true}).inputValue(),initial);
 await journey.getByRole("heading",{name:"Ihre Erklärung vorbereiten",exact:true}).waitFor();
 const previewCases=[
  {lang:"de",doc:"en",warning:"INVALID SAMPLE",heading:"AI TRANSPARENCY DECLARATION",fill:"Mit einem fiktiven Unternehmen ausfüllen",org:"Name des Unternehmens",auth:/Ich erkläre, dass ich befugt bin/,confirm:/Ich bestätige, dass diese Angaben/,validate:"Meine Angaben prüfen",preview:"Vorschau meiner personalisierten Erklärung",report:"Vorschau der Erklärung",annex:"Anhang",annexTitle:"Vorschau des Anhangs"},
  {lang:"en",doc:"de",warning:"UNGÜLTIGES MUSTER",heading:"KI-TRANSPARENZERKLÄRUNG",fill:"Fill with a fictitious company",org:"Company name",auth:/I declare that I am authorised/,confirm:/I confirm that these details/,validate:"Check my information",preview:"Preview my personalised declaration",report:"Declaration preview",annex:"Annex",annexTitle:"Annex preview"},
  {lang:"fr",doc:"fr",warning:"EXEMPLE NON VALABLE",heading:"DÉCLARATION DE TRANSPARENCE IA",fill:"Remplir avec une entreprise fictive",org:"Raison sociale",auth:/Je déclare être habilité/,confirm:/Je confirme que ces renseignements/,validate:"Contrôler mes renseignements",preview:"Voir ma déclaration personnalisée",report:"Aperçu de la déclaration",annex:"Annexe",annexTitle:"Aperçu de l’annexe"},
 ];
 const preparation=journey.locator("#prepare-declaration");
 for(const c of previewCases){
   await journey.locator("#diagnostic-language").selectOption(c.lang);
   assert.equal(await preparation.getAttribute("lang"),c.lang);
   const documentLanguage=preparation.locator("#document-language");
   await documentLanguage.selectOption(c.doc);
   await preparation.getByRole("button",{name:c.fill,exact:true}).click();
   const companyInput=preparation.getByLabel(c.org,{exact:true});
   assert.equal(await companyInput.inputValue(),initial);
   const validate=preparation.getByRole("button",{name:c.validate,exact:true});
   assert.ok(await validate.isDisabled());
   await preparation.getByLabel(c.auth).check();
   assert.ok(await validate.isDisabled());
   await preparation.getByLabel(c.confirm).check();
   await validate.click();
   await preparation.getByRole("button",{name:c.preview,exact:true}).click();
   const report=journey.frameLocator(`iframe[title="${c.report}"]`);
   await report.getByText(c.warning,{exact:true}).first().waitFor();
   assert.equal(await report.locator("html").getAttribute("lang"),c.doc);
   assert.equal(await report.locator("h1").innerText(),c.heading);
   assert.ok(await report.getByText(initial,{exact:true}).first().isVisible());
   assert.equal(await report.getByText(sampleIdentity.declarant,{exact:false}).count(),0,"Nom absent du document principal : "+c.lang);
   assert.equal(await report.locator("img.demo-qr").count(),0,"Pas de QR actif dans l’aperçu : "+c.lang);
   await preparation.getByRole("button",{name:c.annex,exact:true}).click();
   const annex=journey.frameLocator(`iframe[title="${c.annexTitle}"]`);
   await annex.getByText(c.warning,{exact:false}).first().waitFor();
   assert.equal(await annex.locator("html").getAttribute("lang"),c.doc);
   assert.ok(await annex.getByText(sampleIdentity.declarant,{exact:true}).isVisible(),"Nom présent dans l’annexe privée : "+c.lang);
   const alternateUi=c.lang==="fr"?"en":"fr";
   await journey.locator("#diagnostic-language").selectOption(alternateUi);
   assert.equal(await preparation.locator("#document-language").inputValue(),c.doc);
   assert.equal(await journey.frameLocator("#prepare-declaration iframe").locator("html").getAttribute("lang"),c.doc);
   await journey.locator("#diagnostic-language").selectOption(c.lang);
   const buttonNames={de:"Beispielregister herunterladen (CSV)",en:"Download the sample register (CSV)",fr:"Télécharger le registre fictif (CSV)"};
   const downloadPromise=journey.waitForEvent("download");
   await preparation.getByRole("button",{name:buttonNames[c.lang],exact:true}).click();
   const download=await downloadPromise;
   assert.match(download.suggestedFilename(),new RegExp("^AD-DEMO-[A-Z0-9]+-registry-"+c.doc+"\\.csv$"));
   const csv=await readFile(await download.path(),"utf8");
   assert.equal(csv.charCodeAt(0),0xFEFF);
   const reportRef=download.suggestedFilename().split("-registry-")[0];
   assert.ok(csv.includes(reportRef));
   assert.ok(csv.includes(c.warning));
   assert.ok(await annex.getByText(reportRef,{exact:false}).first().isVisible());
   assert.ok(csv.includes('"T50-1"'));
   assert.ok(!csv.includes(sampleIdentity.declarant));
   const htmlButton={de:"Beispiel-Transparenzseite herunterladen (HTML)",en:"Download the sample transparency page (HTML)",fr:"Télécharger la page de transparence fictive (HTML)"};
   const htmlDownloadPromise=journey.waitForEvent("download");
   await preparation.getByRole("button",{name:htmlButton[c.lang],exact:true}).click();
   const htmlDownload=await htmlDownloadPromise;
   assert.equal(htmlDownload.suggestedFilename(),reportRef+"-transparency-"+c.doc+".html");
   const file=await readFile(await htmlDownload.path(),"utf8");
   assert.ok(file.includes('<html lang="'+c.doc+'"'));
   assert.ok(file.includes(reportRef));
   assert.ok(!file.includes(sampleIdentity.declarant) && !file.includes(sampleIdentity.organization));
   const exported=await browser.newPage({viewport:{width:390,height:844}});
   try{
    await exported.setContent(file);
    await exported.locator("main h1").waitFor();
    assert.equal(await exported.locator("li").count(),1);
    assert.equal(await exported.locator("script,iframe,form,img").count(),0);
    assert.ok(await exported.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
   }finally{await exported.close();}

   await journey.screenshot({path:dir+"/preparation-"+c.lang+"-mobile.png",fullPage:true,animations:"disabled"});
   await documentLanguage.selectOption(c.doc==="fr"?"en":"fr");
   assert.equal(await preparation.locator("iframe").count(),0,"La langue des fichiers invalide l’ancien rendu");
   assert.equal(await companyInput.inputValue(),initial);
   const rebuild=preparation.getByRole("button",{name:c.preview,exact:true});
   await rebuild.click();
   assert.equal(await report.locator("html").getAttribute("lang"),c.doc==="fr"?"en":"fr");
   await companyInput.fill("Atelier Test (fictif)");
   assert.equal(await preparation.locator("iframe").count(),0,"Un changement annule l’ancien aperçu : "+c.lang);
   assert.ok(await validate.isDisabled(),"Une nouvelle confirmation est obligatoire : "+c.lang);
   console.log("Préparation et dossier fictif "+c.doc+" via interface "+c.lang+" : OK");
 }
 assert.deepEqual(submissions,[],"La préparation et l’aperçu ne doivent pas envoyer de POST");
 assert.deepEqual(journeyErrors,[],"Aucune erreur JavaScript dans le parcours");
 await journey.goto(origin+"/fr/diagnostic");await journey.locator('input[name="scope"][value="no"]').check();await journey.getByRole("button",{name:"Continuer",exact:true}).click();
 await journey.getByRole("region",{name:"Orientation avant commande"}).waitFor();assert.equal(await journey.getByRole("button",{name:/Préparer ma déclaration/}).count(),0);
 await journey.locator("#diagnostic-language").selectOption("de");await journey.getByRole("region",{name:"Orientierung vor der Bestellung"}).waitFor();assert.equal(await journey.locator('[aria-labelledby="offer-title"]').count(),0);
 await journey.close();
 // Verify actual downloadable PDFs on the product page.
 const page=await browser.newPage();
 await page.goto(origin+"/fr/product");
 await checkPreview(page);
 for(const name of ["dossier-exemple.pdf","annexe-exemple.pdf"]){const response=await page.request.get(origin+"/specimens/"+name);assert.equal(response.status(),200);assert.equal((await response.body()).subarray(0,5).toString(),"%PDF-");}
 await page.close();
 console.log("Aperçu produit : OK");
}finally{await browser?.close();child.kill("SIGTERM");}
