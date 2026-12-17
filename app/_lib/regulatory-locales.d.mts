import type {Locale} from "./intake-locales.mjs";
import type {evaluate,RegulatoryRow} from "./regulatory.mjs";
export const RESULT_LOCALE_VERSION:string;
export function message(id:string):{id:string;text:string};
export function regulatoryMessageIds():string[];
export function translateRegulatoryMessage(id:string,locale:Locale):string;
export function regulatoryLabel(group:"status"|"implementation"|"orientation"|"gate",id:string,locale:Locale):string;
export function localizeAssessment(assessment:ReturnType<typeof evaluate>,locale:Locale):Omit<ReturnType<typeof evaluate>,"rows">&{locale:Locale;localeVersion:string;orientationLabel:string;orientationReason:string;rows:(RegulatoryRow&{statusLabel:string;implementationLabel:string;localizedSources:{id:string;url:string;locale:Locale}[]})[]};
