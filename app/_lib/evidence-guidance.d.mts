import type {RegulatoryRow} from "./regulatory.mjs";
export const DOCUMENTARY_GUIDANCE_VERSION:string;
export const CODE_URL:string;
export function evidenceGuidance(id:string):string[];
export function codeRelevant(rows:RegulatoryRow[]):boolean;
