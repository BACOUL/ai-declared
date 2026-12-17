import type {evaluate} from "./regulatory.mjs";
import type {Measures} from "./measures.mjs";
export type Identity={organization:string;country:string;companyId?:string;system:string;purpose:string;declarant:string;capacity:string;roleBasis:string;authorized:boolean;confirmed:boolean};
export const IDENTITY_VERSION:string;
export const IDENTITY_FIELDS:{key:Exclude<keyof Identity,"authorized"|"confirmed">;label:string;max:number;optional?:boolean}[];
export function validateIdentity(input:unknown):Identity;
export function checkCoherence(assessment:ReturnType<typeof evaluate>,measures:Measures):string[];
