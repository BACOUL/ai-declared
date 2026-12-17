import type {Answers} from "../app/_lib/intake.mjs";
import type {Identity} from "../app/_lib/identity.mjs";
import type {Measures} from "../app/_lib/measures.mjs";
export const sampleAnswers:Answers;
export const sampleIdentity:Identity & {documentId:string;issuedDate:string;declaredMeasures:Measures};
