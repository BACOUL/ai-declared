export const TOKEN_PATTERN:RegExp;
export type DemoRecord={token:string;documentId:string;issuedDate:string;organization:string;system:string;sha256:string;status:"demo";schemaVersion:1};
export function newToken():string;
export function digestPdf(bytes:Buffer):string;
export function verificationUrl(origin:string,token:string):string;
export function demoRecord(input:{token:string;documentId:string;issuedDate:string;organization:string;system:string;pdfBytes:Buffer}):DemoRecord;
export function lookupDemo(record:unknown,token:string):Omit<DemoRecord,"token"|"schemaVersion">|null;

export function documentQrUrl(origin:string,documentId:string):string;
