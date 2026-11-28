export type Answers = Record<string,string>;
export interface Question {id:string;section:string;label:string;help:string;options:{value:string;label:string}[];when:Record<string,string[]>}
export const QUESTIONNAIRE_VERSION:string;
export const questions:Question[];
export function gate(answers:Answers):string|null;
export function visibleQuestions(answers:Answers):Question[];
export function nextQuestion(answers:Answers):Question|null;
export function applyAnswer(answers:Answers,id:string,value:string):Answers;
export function orientation(answers:Answers):{kind:"review"|"incomplete"|"clarify"|"collected";reason:string|null;canPurchase:false};

export function validateAnswers(input:unknown):Answers;
