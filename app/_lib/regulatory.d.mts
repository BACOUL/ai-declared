import type {Answers} from "./intake.mjs";
export const RULESET_VERSION:string;
export const TRANSPARENCY_START:string;
export const MARKING_TRANSITION_END:string;
export const LEGAL_SOURCE_IDS:Readonly<{A4:string;T50:string;TRANSITION:string;AMENDMENT:string;GUIDANCE:string}>;
export type Status="applicable"|"non_applicable"|"indetermine"|"revue_specialisee"|"transition"|"hors_perimetre";
export interface RegulatoryRow {id:string;article:string;title:string;status:Status;reason:string;action:string;evidence:string;source:string;due:string|null;additionalSources:string[];sourceIds:string[];messageIds:{reason:string;action:string|null;evidence:string|null};implementation:string}
export function evaluate(input:Answers,date:string):{version:string;evaluationDate:string;orientation:{kind:string;reason:string|null;canPurchase:false};canPurchase:false;rows:RegulatoryRow[];limitations:string[];limitationIds:string[]};
