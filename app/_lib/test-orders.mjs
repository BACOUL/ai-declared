// Internal worker only. No public checkout endpoint or database credentials.
export function createTestOrders(client){
 const read=async(sql,params)=>{const r=(await client.query(sql,params)).rows[0];return r?{id:r.id,status:r.status,sessionId:r.stripe_session_id}:null;};
 return {
  get:id=>read("SELECT id,status,stripe_session_id FROM ad_registry.test_orders WHERE id=$1::uuid",[id]),
  findBySession:id=>read("SELECT id,status,stripe_session_id FROM ad_registry.test_orders WHERE stripe_session_id=$1",[id]),
  async bind(id,s){const r=await client.query("SELECT ad_registry.test_bind_session($1::uuid,$2) AS ok",[id,s]);if(r.rows[0]?.ok!==true)throw Error("Session non associée");},
  async markPaid(proof){const r=await client.query("SELECT ad_registry.test_mark_paid($1::uuid,$2,$3,$4) AS created",[proof.orderId,proof.sessionId,proof.amount,proof.currency]);if(typeof r.rows[0]?.created!=="boolean")throw Error("Paiement non enregistré");return {queued:r.rows[0].created};}
 };
}
