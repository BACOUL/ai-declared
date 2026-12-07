import {TOKEN_PATTERN,digestPdf} from "./verification.mjs";
// Driver injected by a server-only worker. No browser, no public issuance endpoint.
export function createRegistry(client){
 if(!client||typeof client.query!=="function")throw Error("Client SQL requis");
 return {
  async register({documentId,issuanceKey,token,organization,system,rulesetVersion,templateVersion,consent,pdf,annex,retainUntil}){
   if(consent!==true||!TOKEN_PATTERN.test(token)||!/^AD-[A-Z0-9-]{8,64}$/.test(documentId)||documentId.startsWith("AD-DEMO-"))throw Error("Délivrance non autorisée ou identifiant invalide");
   digestPdf(pdf);digestPdf(annex);
   const r=await client.query("SELECT ad_registry.register_document($1,$2::uuid,$3,$4,$5,$6,$7,$8,$9::bytea,$10::bytea,$11::timestamptz) AS document_id",[documentId,issuanceKey,token,organization,system,rulesetVersion,templateVersion,true,pdf,annex,retainUntil]);
   if(r.rows[0]?.document_id!==documentId)throw Error("Enregistrement non confirmé");
   return {documentId,sha256:digestPdf(pdf)};
  },
  async lookup(token){
   if(!TOKEN_PATTERN.test(token))return null;
   const r=await client.query("SELECT * FROM ad_registry.lookup_document($1)",[token]);
   return r.rows[0]??null;
  },
  async revoke(documentId){const r=await client.query("SELECT ad_registry.revoke_document($1) AS revoked",[documentId]);return r.rows[0]?.revoked===true;}
 };
}
