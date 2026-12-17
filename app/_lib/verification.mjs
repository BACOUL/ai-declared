import {createHash,randomBytes} from "node:crypto";
export const TOKEN_PATTERN=/^[a-f0-9]{48}$/;
export function newToken(){return randomBytes(24).toString("hex");}
export function digestPdf(bytes){if(!Buffer.isBuffer(bytes)||bytes.length<5||bytes.subarray(0,5).toString()!=="%PDF-")throw Error("PDF attendu");return createHash("sha256").update(bytes).digest("hex");}
export function verificationUrl(origin,token){if(!TOKEN_PATTERN.test(token))throw Error("Référence invalide");const u=new URL(origin);if(u.username||u.password||u.pathname!=="/"||u.search||u.hash||!(u.protocol==="https:"||(u.protocol==="http:"&&["localhost","127.0.0.1"].includes(u.hostname))))throw Error("Origine de test invalide");return new URL("/verification?ref="+token,u).href;}
export function demoRecord({token,documentId,issuedDate,organization,system,pdfBytes}){
 if(!TOKEN_PATTERN.test(token)||!/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(documentId))throw Error("Identifiant de démonstration attendu");
 return {token,documentId,issuedDate,organization,system,sha256:digestPdf(pdfBytes),status:"demo",schemaVersion:1};
}
export function lookupDemo(record,token){
 if(!TOKEN_PATTERN.test(token)||!record||record.token!==token||record.status!=="demo"||record.schemaVersion!==1||!/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(record.documentId)||!/^([a-f0-9]{64})$/.test(record.sha256))return null;
 return {documentId:record.documentId,issuedDate:record.issuedDate,organization:record.organization,system:record.system,sha256:record.sha256,status:"demo"};
}

// Public QR: reference only, independent of the test registry.
export function documentQrUrl(origin,documentId){
 if(typeof documentId!=="string"||!/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(documentId))throw Error("Référence de démonstration invalide");
 const u=new URL(origin);
 if(u.username||u.password||u.pathname!=="/"||u.search||u.hash||!(u.protocol==="https:"||(u.protocol==="http:"&&["localhost","127.0.0.1"].includes(u.hostname))))throw Error("Origine de test invalide");
 return new URL("/verify?id="+encodeURIComponent(documentId),u).href;
}
