import test from "node:test";
import assert from "node:assert/strict";
import {preparationTopics} from "../app/_lib/preparation-topics.mjs";

// Synthetic triples, ordered FR, EN, DE. Empty means the general question.
const cases = [
 [[0],"Un chatbot répond aux clients","Our chat-bot answers questions","Unser Chatbot beantwortet Fragen"],
 [[1],"Nous créons des VIDÉOS","We generate images","Wir erstellen Bilder"],
 [[2],"Tri des candidatures","We rank applicants","Wir prüfen Bewerbungen"],
 [[0,1],"Assistant et génération de photos","An assistant generates content","Der Assistent erzeugt Inhalte"],
 [[0,2],"Chatbot de recrutement","Recruiting chatbot","Chatbot für Bewerber"],
 [[0],"Chatbot puis chatbot","Two chatbots","Zwei Chatbots"],
 [[],"Aucun chatbot","No chatbot","Kein Chatbot"],
 [[],"Pas de recrutement","We don’t use AI for hiring","Wir prüfen keine Bewerbungen"],
 [[],"Sans création d’images","Without generated images","Ohne Bilder"],
 [[0],"Chatbot sans images","A chatbot without images","Ein Chatbot ohne Bilder"],
 [[1],"Pas de chatbot mais des images","No chatbot but images","Kein Chatbot, aber Bilder"],
 [[2],"Sans vidéo. Tri des candidats","No video. Ranking applicants","Keine Videos. Bewerbungen prüfen"],
 [[0],"Le chatbot ne génère pas de photos","The chatbot does not generate photos","Der Chatbot erstellt keine Fotos"],
 [[],"Prévision des ventes","Demand forecast","Umsatzprognose"],
 [[],"Suivi des contentieux","We measure discontent","Wir planen die Ausbildung"],
 [[],"Notre image de marque","Our brand image","Unser Markenbild"],
 [[1],"Images sans chatbot","Images, no chatbot","Bilder ohne Chatbot"],
 [[2],"Salariés et recrutement","Employees and hiring","Beschäftigte und Bewerber"],
 [[0,1,2],"Chatbot, images et candidats","Images, applicants and chatbots","Bilder, Bewerber und Chatbots"],
 [[],"Ni photos ni vidéos","Neither photos nor videos","Weder Fotos noch Videos"],
 [[1],"Pas seulement des images","Not only images","Nicht nur Bilder"],
 [[1],"Nous créons des visuels","We generate pictures","Wir erstellen Fotos"]
];
for(const [column,locale] of ["fr","en","de"].entries()){
 for(const [index,[expected,...notes]] of cases.entries()){
  test(locale+" preparation "+(index+1),()=>{
   assert.deepEqual(preparationTopics(notes[column]),expected);
  });
 }
}
