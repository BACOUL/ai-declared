import test from "node:test";
import assert from "node:assert/strict";
import {validateIdentity,checkCoherence,IDENTITY_FIELDS} from "../app/_lib/identity.mjs";
import {evaluate} from "../app/_lib/regulatory.mjs";
import {sampleAnswers,sampleIdentity} from "../scripts/sample-document.mjs";
const identity=Object.fromEntries([...IDENTITY_FIELDS.map(f=>[f.key,sampleIdentity[f.key]]),["authorized",true],["confirmed",true]]);
const a=evaluate(sampleAnswers,sampleIdentity.issuedDate);
test("complete identity accepted",()=>assert.equal(validateIdentity(identity).capacity,"Responsable conformité"));
test("missing declarant rejected",()=>assert.throws(()=>validateIdentity({...identity,declarant:""})));
test("authority required",()=>assert.throws(()=>validateIdentity({...identity,authorized:false})));
test("confirmation required",()=>assert.throws(()=>validateIdentity({...identity,confirmed:false})));
test("unknown field rejected",()=>assert.throws(()=>validateIdentity({...identity,secret:"test"})));
test("role justification required",()=>assert.throws(()=>validateIdentity({...identity,roleBasis:""})));
test("length bounded",()=>assert.throws(()=>validateIdentity({...identity,capacity:"a".repeat(81)})));
test("no contradiction for sample",()=>assert.deepEqual(checkCoherence(a,sampleIdentity.declaredMeasures),[]));
test("conflicting literacy declaration flagged",()=>assert.equal(checkCoherence(a,{A4:{status:"not_implemented"}}).length,1));
test("non documented is not absence of implementation",()=>{const b=evaluate({...sampleAnswers,literacy:"no"},sampleIdentity.issuedDate);assert.deepEqual(checkCoherence(b,{A4:{status:"implemented"}}),[]);});

test("professional ID optional and bounded",()=>{assert.equal(validateIdentity({...identity,companyId:""}).companyId,undefined);assert.equal(validateIdentity({...identity,companyId:"DEMO-001"}).companyId,"DEMO-001");assert.throws(()=>validateIdentity({...identity,companyId:"x".repeat(61)}));});
