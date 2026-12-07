import type {evaluate} from "./regulatory.mjs";
import type {Locale} from "./intake-locales.mjs";
import type {Answers} from "./intake.mjs";
import type {Measures} from "./measures.mjs";
export function buildDemoRegistryCsv(input:{assessment:ReturnType<typeof evaluate>;answers:Answers;declaredMeasures:Measures;documentId:string;locale:Locale}):string;
