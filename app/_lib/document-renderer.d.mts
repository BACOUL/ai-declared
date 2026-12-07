import type {Answers} from "./intake.mjs";
import type {Identity} from "./identity.mjs";
import type {Measures} from "./measures.mjs";
import type {evaluate} from "./regulatory.mjs";
export const PDF_TEMPLATE_VERSION:string;
export function buildDraft(input:Identity & {answers:Answers;documentId:string;issuedDate:string;locale?:"fr"|"en"|"de";logoDataUrl:string;declaredMeasures?:Measures;verificationDemo?:{url:string;qrDataUrl:string}}):{html:string;pageCount:number;annexHtml:string;annexPageCount:number;assessment:ReturnType<typeof evaluate>};
