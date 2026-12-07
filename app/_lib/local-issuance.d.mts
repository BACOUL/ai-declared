import type {DemoRecord} from "./verification.mjs";
export function localDemoAllowed(env?:NodeJS.ProcessEnv):boolean;
export function lookupLocal(token:string):Promise<Omit<DemoRecord,"token"|"schemaVersion">|null>;
export function issueLocalDemo(input:unknown,options?:{chrome?:string;now?:Date}):Promise<{documentId:string;token:string;verificationUrl:string;pdf:string;annex:string;registryCsv:string;transparencyHtml:string}>;
