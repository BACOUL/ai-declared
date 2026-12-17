import {createHmac,timingSafeEqual} from "node:crypto";
export const PRODUCT="ai-declared-transparence-test";
export const TEST_AMOUNT=8900; // 89 EUR test, not a commercial price or tax policy
export const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const SESSION=/^cs_test_[a-zA-Z0-9_]{8,200}$/;
function orderId(id){if(typeof id!=="string"||!UUID.test(id))throw Error("Commande invalide");return id;}
export function createStripeTest({key,origin,request=fetch}){
 if(typeof key!=="string"||!key.startsWith("sk_test_"))throw Error("Clé Stripe test uniquement");
 const u=new URL(origin);
 if(u.username||u.password||u.pathname!=="/"||u.search||u.hash||!(u.protocol==="https:"||(u.protocol==="http:"&&["localhost","127.0.0.1"].includes(u.hostname))))throw Error("Origine de test invalide");
 const base=u.origin;
 async function call(path,options={}){
  const res=await request("https://api.stripe.com/v1/"+path,{...options,headers:{Authorization:"Bearer "+key,...options.headers},redirect:"error",signal:AbortSignal.timeout(15000)});
  if(!res.ok)throw Error("Stripe test indisponible");
  return res.json();
 }
 return {
  async create(order){
   const id=orderId(order.id);
   const p=new URLSearchParams({"mode":"payment","payment_method_types[0]":"card","client_reference_id":id,"metadata[product]":PRODUCT,"metadata[order_id]":id,"line_items[0][price_data][currency]":"eur","line_items[0][price_data][unit_amount]":String(TEST_AMOUNT),"line_items[0][price_data][product_data][name]":"AI-Declared — Déclaration de transparence IA (TEST)","line_items[0][quantity]":"1","success_url":base+"/paiement-test?etat=retour","cancel_url":base+"/paiement-test?etat=annule","locale":"fr"});
   const s=await call("checkout/sessions",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","Idempotency-Key":"ad-test-"+id},body:p.toString()});
   if(s.livemode!==false||!SESSION.test(s.id)||s.client_reference_id!==id)throw Error("Session test invalide");
   const url=new URL(s.url);
   if(url.protocol!=="https:"||url.hostname!=="checkout.stripe.com"||url.username||url.password||url.port)throw Error("URL Checkout invalide");
   return {id:s.id,url:url.href};
  },
  async retrieve(id){if(!SESSION.test(id))throw Error("Session test invalide");return call("checkout/sessions/"+encodeURIComponent(id));}
 };
}
export function validatePaidSession(session,order){
 if(!session||!order||!SESSION.test(session.id)||session.id!==order.sessionId||session.livemode!==false||session.mode!=="payment"||session.status!=="complete"||session.payment_status!=="paid"||session.amount_total!==TEST_AMOUNT||session.currency!=="eur"||session.client_reference_id!==orderId(order.id)||session.metadata?.product!==PRODUCT||session.metadata?.order_id!==order.id)throw Error("Paiement test non confirmé");
 return {orderId:order.id,sessionId:session.id,amount:TEST_AMOUNT,currency:"eur"};
}
// Stripe webhook signature: raw body, timestamp and all v1 signatures, replay window.
// Only used in test mode; follow with independent server-side retrieval.
export function parseTestWebhook(raw,signature,secret,now=Math.floor(Date.now()/1000)){
 if(typeof raw!=="string"||Buffer.byteLength(raw)>262144||typeof signature!=="string"||typeof secret!=="string"||!secret.startsWith("whsec_"))throw Error("Webhook invalide");
 const parts=signature.split(",").map(x=>x.trim().split("="));
 const times=parts.filter(x=>x[0]==="t").map(x=>x[1]);
 if(times.length!==1||!/^\d{1,12}$/.test(times[0])||Math.abs(now-Number(times[0]))>300)throw Error("Horodatage webhook invalide");
 const expected=createHmac("sha256",secret).update(times[0]+"."+raw).digest();
 if(!parts.some(([k,v])=>k==="v1"&&/^[a-f0-9]{64}$/.test(v)&&timingSafeEqual(expected,Buffer.from(v,"hex"))))throw Error("Signature webhook invalide");
 const e=JSON.parse(raw);
 if(e.livemode!==false||typeof e.id!=="string"||!/^evt_[a-zA-Z0-9_]{4,200}$/.test(e.id))throw Error("Événement test invalide");
 if(!["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(e.type))return null;
 const s=e.data?.object;if(!SESSION.test(s?.id)||s.livemode!==false)throw Error("Session webhook invalide");
 return {eventId:e.id,sessionId:s.id};
}
export function createTestCheckout({stripe,orders}){
 return {
  async start(id){orderId(id);const order=await orders.get(id);if(!order||order.status!=="pending")throw Error("Commande non disponible");const s=await stripe.create(order);await orders.bind(id,s.id);return s.url;},
  async reconcile(sessionId){const order=await orders.findBySession(sessionId);if(!order)throw Error("Commande inconnue");const session=await stripe.retrieve(sessionId);const proof=validatePaidSession(session,order);return orders.markPaid(proof);}
 };
}
