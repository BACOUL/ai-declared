import {TOKEN_PATTERN,lookupDemo} from "./verification.mjs";
const HASH=/^[a-f0-9]{64}$/;
export function createDemoRegistry(client){
 if(!client||typeof client.query!=="function")throw Error("Client SQL requis");
 return {
  async store(record,{consent=false}={}){
   if(consent!==true||!record||!lookupDemo(record,record.token)||!HASH.test(record.sha256)||
    typeof record.organization!=="string"||!/ficti(?:f|ve)/i.test(record.organization)||
    typeof record.system!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(record.issuedDate))throw Error("Enregistrement de démonstration non autorisé");
   const result=await client.query("SELECT ad_demo.store_record($1,$2,$3::date,$4,$5,$6,$7) AS document_id",[record.token,record.documentId,record.issuedDate,record.organization,record.system,record.sha256,true]);
   if(result.rows[0]?.document_id!==record.documentId)throw Error("Enregistrement non confirmé");
  },
  async lookup(token){
   if(!TOKEN_PATTERN.test(token))return null;
   const result=await client.query("SELECT document_id,issued_date::text,organization,system_name,sha256,status FROM ad_demo.lookup_record($1)",[token]);
   const row=result.rows[0];
   if(!row||row.status!=="demo")return null;
   return lookupDemo({token,schemaVersion:1,documentId:row.document_id,issuedDate:row.issued_date,organization:row.organization,system:row.system_name,sha256:row.sha256,status:row.status},token);
  }
 };
}
