import type {evaluate} from "./regulatory.mjs";
import type {Locale} from "./intake-locales.mjs";
export function buildDemoTransparencyHtml(input:{assessment:ReturnType<typeof evaluate>;documentId:string;locale:Locale}):string;
