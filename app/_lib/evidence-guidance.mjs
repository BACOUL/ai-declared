// Questions documentaires utiles ; pas de nouvelles obligations légales autonomes.
export const DOCUMENTARY_GUIDANCE_VERSION="ad-evidence-2026-11-28.1";
export const CODE_URL="https://digital-strategy.ec.europa.eu/fr/faqs/code-practice-transparency-ai-generated-content";
export const GUIDANCE={
 "T50-1":["Mention exacte et langue","Emplacement au début du premier échange","Public et contexte d'interaction","Capture ou scénario de test"],
 "T50-2":["Média et méthode de marquage lisible par machine","Version et tests d'efficacité/détection","Robustesse, fiabilité et interopérabilité","Limites, état de la technique et justification des choix"],
 "T50-4A":["Type de contenu et mention réellement utilisée","Emplacement et moment de première exposition","Modalité adaptée à une œuvre artistique le cas échéant","Exemple ou référence de diffusion"],
 "T50-4B":["Mention et publication concernée","Exposition et mode de présentation","Responsabilité éditoriale et trace de contrôle humain, si exception revendiquée"],
 "T50-5":["Mention claire et reconnaissable","Moment de première interaction/exposition","Accessibilité selon les exigences applicables","Test ou preuve de mise en œuvre"],
 "A4":["Personnel et autres personnes agissant pour le compte de l'organisation","Connaissances, expérience et besoins identifiés","Contexte d'usage et publics affectés","Actions, dates et traces de sensibilisation"]
};
export function evidenceGuidance(id){return GUIDANCE[id]||[];}
export function codeRelevant(rows){return rows.some(r=>["T50-2","T50-4A","T50-4B"].includes(r.id)&&["applicable","transition"].includes(r.status));}
