export const IDENTITY_VERSION="ad-identity-0.2";
export const IDENTITY_FIELDS=[
 {key:"organization",label:"Raison sociale",max:120},
 {key:"country",label:"Pays de l'organisation",max:80},
 {key:"companyId",label:"Identifiant professionnel (SIREN, registre local, facultatif)",max:60,optional:true},
 {key:"system",label:"Système IA et version",max:120},
 {key:"purpose",label:"Finalité et contexte d'utilisation",max:180},
 {key:"declarant",label:"Nom du déclarant habilité",max:100},
 {key:"capacity",label:"Fonction du déclarant",max:80},
 {key:"roleBasis",label:"Justification du rôle déclaré (ex. contrat ou usage interne)",max:180}
];
export function validateIdentity(input){
 if(!input||typeof input!=="object"||Array.isArray(input))throw Error("Identification invalide");
 const allowed=[...IDENTITY_FIELDS.map(f=>f.key),"authorized","confirmed"];
 if(Object.keys(input).some(k=>!allowed.includes(k)))throw Error("Champ d'identification inattendu");
 const out={};
 for(const f of IDENTITY_FIELDS){const v=input[f.key];if(f.optional&&(v===undefined||v===""))continue;if(typeof v!=="string"||!v.trim()||v.length>f.max||/[\u0000-\u001f\u007f]/.test(v))throw Error("Renseignez : "+f.label);out[f.key]=v.trim();}
 if(input.authorized!==true||input.confirmed!==true)throw Error("Confirmer l'habilitation et l'exactitude des renseignements");
 return {...out,authorized:true,confirmed:true};
}
export function checkCoherence(assessment,measures){
 const warnings=[];
 const a4=assessment.rows.find(r=>r.id==="A4"),m=measures.A4;
 // "Non documentée" is not equivalent to non-implementation. Request clarification, not a finding of noncompliance.
 if(a4?.implementation==="documentee_declaree"&&m?.status==="not_implemented")warnings.push("Article 4 : des mesures documentées ont été déclarées au diagnostic, puis aucune mise en œuvre. Clarifiez la situation.");
 if(a4?.implementation==="partielle_declaree"&&m?.status==="not_implemented")warnings.push("Article 4 : une documentation partielle a été déclarée, puis aucune mise en œuvre. Clarifiez la situation.");
 return warnings;
}
