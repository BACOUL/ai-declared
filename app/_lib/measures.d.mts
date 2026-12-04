import type {evaluate,RegulatoryRow} from "./regulatory.mjs";
export type MeasureStatus="implemented"|"partial"|"planned"|"not_implemented"|"unknown";
export type Measure={status:MeasureStatus;description?:string;evidenceRef?:string};
export type Measures=Record<string,Measure>;
export const MEASURE_STATES:Record<MeasureStatus,string>;
export function eligibleRows(assessment:ReturnType<typeof evaluate>):RegulatoryRow[];
export function canPrepare(assessment:ReturnType<typeof evaluate>):boolean;
export function validateMeasures(assessment:ReturnType<typeof evaluate>,measures:unknown):Measures;
