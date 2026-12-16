// Optional prompts only. Keep these indices aligned with Preparation.tsx.
// No input or match is used as an answer to the regulatory questionnaire.
const topics = [
 /\b(?:chat[ -]?bots?|assistant(?:s|e|es)?|assistent(?:en|in|innen)?|conversational|dialogsysteme?)\b/,
 /\b(?:images?|photos?|fotos?|pictures?|visuels?|videos?|audios?|deepfakes?|contenus?|content|inhalte?|bild(?:er|ern)?|stimmen?)\b/,
 /\b(?:recrut\w*|recruit\w*|candidat\w*|applicants?|hiring|employees?|salarie[es]*|bewerb\w*|personalentscheid\w*|beschaftigt\w*)\b/
];
const negative = /\b(?:pas|sans|aucun[e]?|ni|no|not|never|without|neither|nor|kein(?:e|en|em|er|es)?|ohne|nicht|weder)\b/;

// Keep positive mentions before a negation. Reset at explicit contrasts.
// These are deliberately narrow cues, not a general language parser.
export function preparationTopics(note) {
 const clauses=note.slice(0,500).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/\b(?:pas seulement|not only|nicht nur|image de marque|brand image)\b/g," ")
  .replace(/n['’]t\b/g," not")
  .split(/[.,;!?\n]|\b(?:mais|but|aber|cependant|however|sondern)\b/)
  .map(part=>part.split(negative,1)[0]);
 return topics.flatMap((pattern,i)=>clauses.some(part=>pattern.test(part))?[i]:[]);
}
