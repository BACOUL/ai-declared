// Fictional evaluation set, separate from the development examples.
// Run manually to measure limitations. No regulatory labels are inferred.
import {preparationTopics} from "../app/_lib/preparation-topics.mjs";
const examples=[
 [[1],"Des vidéos, le chatbot est exclu.","We make videos. A chatbot is ruled out.","Wir drehen Videos. Chatbots sind ausgeschlossen."],
 [[0],"Le chatbot répond sans produire de contenus.","Our chatbot replies without creating content.","Der Chatbot antwortet ohne Inhalte zu erstellen."],
 [[2],"Nous classons les CV reçus.","We rank résumés.","Wir sortieren Lebensläufe."],
 [[],"L’assistant humain prépare les dossiers.","A human assistant files the forms.","Ein menschlicher Assistent sortiert die Akten."],
 [[0,2],"Un assistant aide les candidats.","An assistant helps applicants.","Ein Assistent unterstützt Bewerber."],
 [[1],"Création de vidéos sans recrutement.","Video creation without hiring.","Videos ohne Personalentscheidungen."]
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
