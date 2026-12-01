import type {Answers,Question} from "./intake.mjs";
export type Locale="fr"|"en"|"de";
export const INTAKE_LOCALE_VERSION:string;
export function localizeQuestion(question:Question,locale:Locale):Question;
export function localizedQuestions(locale:Locale):Question[];
export function localizedNextQuestion(answers:Answers,locale:Locale):Question|null;
export function localizedVisibleQuestions(answers:Answers,locale:Locale):Question[];
