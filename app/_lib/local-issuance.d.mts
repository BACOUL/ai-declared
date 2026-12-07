import type {DemoRecord} from "./verification.mjs";
import type {Locale} from "./intake-locales.mjs";
export function localDemoAllowed(env?:NodeJS.ProcessEnv):boolean;
export function lookupLocal(token:string):Promise<Omit<DemoRecord,"token"|"schemaVersion">|null>;
export function issueLocalDemo(input:unknown,options?:{chrome?:string;now?:Date}):Promise<{documentId:string;token:string;locale:Locale;verificationUrl:string;pdf:string;annex:string;registryCsv:string;transparencyHtml:string}>;
