// Optional prompts only. Keep these indices aligned with Preparation.tsx.
// No input or match is used as an answer to the regulatory questionnaire.
const topics = [
 /\b(?:chat[ -]?bots?|assistant(?:s|e|es)?|assistent(?:en|in|innen)?|conversational|dialogsysteme?)\b/g,
 /\b(?:images?|photos?|fotos?|pictures?|visuels?|videos?|audios?|deepfakes?|contenus?|content|inhalte?|bild(?:er|ern)?|stimmen?)\b/g,
 /\b(?:cvs?|curriculums? vitae|lebenslauf(?:e|en|s)?|recrut\w*|recruit\w*|candidat\w*|applicants?|hiring|employees?|salarie[es]*|bewerb\w*|personalentscheid\w*|beschaftigt\w*)\b/g
];
const negative = /\b(?:pas|sans|aucun[e]?|ni|no|not|never|without|neither|nor|kein(?:e|en|em|er|es)?|ohne|nicht|weder)\b/;

// Remove only a directly excluded mention, retaining other uses in the clause.
const excluded = /^(?:est|sont|reste|restent) exclu(?:e|s|es)?\b|^(?:is|are|was|were) (?:ruled out|excluded|not used)\b|^(?:ist|sind|wird|werden) (?:ausgeschlossen|nicht (?:verwendet|eingesetzt))\b/;
function mentioned(pattern,part) {
 const stop=part.search(negative);
 for(const match of part.matchAll(pattern)){
  if(stop>=0 && match.index>=stop) break;
  if(!excluded.test(part.slice(match.index+match[0].length).trimStart())) return true;
 }
 return false;
}

// Keep positive mentions before a negation. Reset at explicit contrasts.
// These are deliberately narrow cues, not a general language parser.
export function preparationTopics(note) {
 const clauses=note.slice(0,500).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/\b(?:pas seulement|not only|nicht nur|image de marque|brand image)\b/g," ")
  .replace(/\b(?:assistant(?:e|es|s)? humain(?:e|es|s)?|human assistants?|menschlich(?:e|er|es|en|em) assistent(?:en|in|innen)?)\b/g," ")
  // Avoid classifying horsepower and ordinary uses of the verb "resume".
  .replace(/\b(?:moteur|voiture|puissance|auto|engine|car|motor)(?: de| of)?\s+\d+\s*cv\b/g," ")
  .replace(/\b(?:screen|rank|review|sort|parse|filter)(?:s|ed|ing)? (?:a |the )?resumes?\b/g," cv ")
  .replace(/n['’]t\b/g," not")
  .split(/[.,;!?\n]|\b(?:mais|but|aber|cependant|however|sondern)\b/);
 return topics.flatMap((pattern,i)=>clauses.some(part=>mentioned(pattern,part))?[i]:[]);
}
