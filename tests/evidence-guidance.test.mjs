import test from "node:test";
import assert from "node:assert/strict";
import {evidenceGuidance,codeRelevant} from "../app/_lib/evidence-guidance.mjs";
import {evaluate} from "../app/_lib/regulatory.mjs";
import {sampleAnswers,sampleIdentity} from "../scripts/sample-document.mjs";
test("guidance covers all eligible sample rows",()=>{const a=evaluate(sampleAnswers,sampleIdentity.issuedDate);assert.ok(a.rows.filter(r=>["applicable","transition"].includes(r.status)).every(r=>evidenceGuidance(r.id).length>0));assert.equal(codeRelevant(a.rows),true);});
test("voluntary code is not an applicability rule",()=>{assert.equal(codeRelevant([{id:"T50-1",status:"applicable"}]),false);assert.equal(codeRelevant([{id:"T50-2",status:"non_applicable"}]),false);assert.equal(codeRelevant([{id:"T50-4B",status:"applicable"}]),true);});
test("no guidance mistaken for legal conclusion",()=>assert.deepEqual(evidenceGuidance("other"),[]));
