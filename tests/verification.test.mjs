import test from "node:test";
import assert from "node:assert/strict";
import {newToken,verificationUrl,documentQrUrl,digestPdf,demoRecord,lookupDemo} from "../app/_lib/verification.mjs";
const token=newToken(),pdfBytes=Buffer.from("%PDF-demo");
const record=demoRecord({token,documentId:"AD-DEMO-1",issuedDate:"2026-11-28",organization:"Exemple",system:"Assistant",pdfBytes});
test("opaque tokens unique",()=>{assert.match(token,/^[a-f0-9]{48}$/);assert.notEqual(token,newToken());});
test("hash exact bytes and changed bytes differ",()=>{assert.equal(record.sha256,digestPdf(pdfBytes));assert.notEqual(record.sha256,digestPdf(Buffer.from("%PDF-other")));});
test("lookup hides token and private data",()=>{const r=lookupDemo({...record,declarant:"private"},token);assert.equal(r.status,"demo");assert.ok(!("declarant" in r));assert.ok(!("token" in r));});
test("invalid or unknown reference rejected",()=>{assert.equal(lookupDemo(record,newToken()),null);assert.equal(lookupDemo(record,"../"),null);});
test("live document rejected",()=>assert.throws(()=>demoRecord({...record,documentId:"AD-REAL-1",pdfBytes})));
test("verification URL only safe origin",()=>{assert.match(verificationUrl("http://localhost:3000",token),/\/verification\?ref=/);assert.throws(()=>verificationUrl("https://example.com/evil",token));assert.throws(()=>verificationUrl("http://example.com",token));});
test("reject non PDF",()=>assert.throws(()=>digestPdf(Buffer.from("not pdf"))));

test("public QR contains only document ID on fixed guide route",()=>{
 assert.equal(documentQrUrl("https://preview.example.org","AD-DEMO-123"),"https://preview.example.org/verify?id=AD-DEMO-123");
 assert.throws(()=>documentQrUrl("https://preview.example.org/path","AD-DEMO-123"));
 assert.throws(()=>documentQrUrl("https://preview.example.org","AD-DEMO-123&ref=bad"));
});
