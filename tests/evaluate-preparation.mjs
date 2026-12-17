// Fictional evaluation set, separate from the development examples.
// Run manually to measure limitations. No regulatory labels are inferred.
import {preparationTopics} from "../app/_lib/preparation-topics.mjs";
const examples=[
 [[2],"Lecture automatique du curriculum vitae.","We screen a resume.","Wir prüfen den Lebenslauf."],
 [[1],"Une assistante humaine relit les contenus.","A human assistant checks the generated audio.","Menschliche Assistenten prüfen die Videos."],
 [[0],"Les images sont exclues, notre assistant répond.","Images are excluded, our assistant answers.","Bilder sind ausgeschlossen. Unser Assistent antwortet."],
 [[],"L’assistant est une personne.","The assistant is a person.","Der Assistent ist ein Mensch."],
 [[0,2],"Le chatbot aide à trier des CV.","The chatbot helps us review resumes.","Der Chatbot sortiert Lebensläufe."],
 [[1],"Les vidéos sont produites en interne, aucun recrutement.","We create videos internally, no hiring.","Wir erstellen Videos intern, keine Bewerbungen."],
 [[],"Le chatbot n’est plus utilisé.","The chatbot is no longer used.","Der Chatbot wird nicht mehr verwendet."],
 [[2],"Analyse de dossiers de candidature.","We shortlist applicants.","Wir prüfen Bewerbungsunterlagen."]
];
for(const [i,lang] of ["fr","en","de"].entries()){
 let exact=0;
 for(const [id,[expected,...notes]] of examples.entries()){
  const actual=preparationTopics(notes[i]);
  if(JSON.stringify(actual)===JSON.stringify(expected))exact++;
  else console.log(lang,id+1,{expected,actual});
 }
 console.log(lang,exact,"/",examples.length);
}
