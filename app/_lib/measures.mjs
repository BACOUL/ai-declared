export const MEASURE_STATES={implemented:"Mise en œuvre déclarée",partial:"Partielle selon déclaration",planned:"Prévue",not_implemented:"Non mise en œuvre déclarée",unknown:"Non renseignée"};
const field=(value,max)=>{if(typeof value!=="string"||!value.trim()||value.length>max||/[\u0000-\u001f\u007f]/.test(value))throw new Error("Champ documentaire invalide");return value.trim();};
export function eligibleRows(assessment){return assessment.rows.filter(r=>["applicable","transition"].includes(r.status));}
export function canPrepare(assessment){return assessment.orientation.kind==="collected"&&!assessment.rows.some(r=>["indetermine","revue_specialisee","hors_perimetre"].includes(r.status));}
export function validateMeasures(assessment,declaredMeasures){
 if(!canPrepare(assessment))throw new Error("Analyse complémentaire nécessaire");
  if(!declaredMeasures||typeof declaredMeasures!=="object"||Array.isArray(declaredMeasures))throw new Error("Mesures invalides");
 const states=MEASURE_STATES;
 const measures=Object.create(null);
 for(const [id,m] of Object.entries(declaredMeasures)){
  if(!assessment.rows.some(r=>r.id===id&&["applicable","transition"].includes(r.status))||!m||typeof m!=="object"||Array.isArray(m)||Object.keys(m).some(k=>!["status","description","evidenceRef"].includes(k))||!Object.hasOwn(states,m.status))throw new Error("Mesure hors périmètre ou invalide");
  const description=m.description===undefined||m.description===""?"":field(m.description,180);
  const evidenceRef=m.evidenceRef===undefined||m.evidenceRef===""?"":field(m.evidenceRef,100);
  if(["implemented","partial","planned"].includes(m.status)&&!description)throw new Error("Décrire la mesure déclarée");
  measures[id]={status:m.status,description,evidenceRef};
 }

 return measures;
}
