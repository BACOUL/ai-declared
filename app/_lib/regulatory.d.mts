import type {Answers} from "./intake.mjs";
export const RULESET_VERSION:string;
export type Status="applicable"|"non_applicable"|"indetermine"|"revue_specialisee"|"transition"|"hors_perimetre";
export interface RegulatoryRow {id:string;article:string;title:string;status:Status;reason:string;action:string;evidence:string;source:string;due:string|null;additionalSources:string[];implementation:string}
export function evaluate(input:Answers,date:string):{version:string;evaluationDate:string;orientation:{kind:string;reason:string|null;canPurchase:false};canPurchase:false;rows:RegulatoryRow[];limitations:string[]};
