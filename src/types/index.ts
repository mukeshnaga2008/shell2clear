// Master TypeScript Type Definitions for Shell2Clear Industrial Command Center

export type ProcessZoneId = 'ZONE_A' | 'ZONE_B' | 'ZONE_C' | 'ZONE_D' | 'ZONE_E' | 'ZONE_F';

export interface ProcessZone {
  id: ProcessZoneId;
  name: string;
  code: string;
  description: string;
  color: string;
  equipmentCount: number;
}

export type StageStatus = 'pending' | 'in_progress' | 'completed' | 'paused' | 'standby';

export interface ProcessStage {
  id: number;
  name: string;
  zoneId: ProcessZoneId;
  durationMinutes: number;
  description: string;
  activeEquipment: string[];
  inputMaterial: string;
  outputMaterial: string;
  operatingConditions: {
    temperatureC?: string;
    reagent?: string;
    phRange?: string;
    rpm?: number;
    duration?: string;
  };
  keyScienceNote: string;
  status: StageStatus;
  progressPercent: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  zoneId: ProcessZoneId;
  type: 'tank' | 'reactor' | 'conveyor' | 'dryer' | 'mill' | 'filter' | 'meter' | 'separator' | 'hopper';
  tag: string;
  capacity: string;
  powerRating: string;
  materialOfConstruction: string;
  status: 'operational' | 'active' | 'cleaning' | 'maintenance';
  position: [number, number, number];
  rotation?: [number, number, number];
  description: string;
}

export interface MaterialBalanceInputs {
  wetShellMassKg: number;
  moisturePercent: number; // 0 to 100
  chitinFractionPercent: number; // dry basis, e.g., 35%
  chitinRecoveryEfficiencyPercent: number; // e.g., 60%
  chitosanMassYieldPercent: number; // e.g., 85%
}

export interface MaterialBalanceOutputs {
  dryShellMassKg: number;
  estimatedInitialChitinKg: number;
  recoveredChitinKg: number;
  estimatedChitosanOutputKg: number;
  moistureRemovedKg: number;
  mineralAndProteinLossKg: number;
  acetylGroupLossKg: number;
  overallBiomassConversionEfficiencyPercent: number;
}

export interface ChitosanQualityRecord {
  id: string;
  batchId: string;
  timestamp: string;
  degreeOfDeacetylationPercent?: number; // e.g. 75 - 95%
  moistureContentPercent?: number;
  molecularWeightKDa?: number;
  appearance: 'Fine off-white powder' | 'Pale cream flake' | 'Light amber granules' | 'Not measured';
  solubilityIn1PercentAceticAcid: boolean;
  viscosityCP?: number;
  ashContentPercent?: number;
  status: 'Planned' | 'In Production' | 'Quality Verified' | 'Research Sample';
  qcNotes: string;
  isSimulated: boolean;
}

export interface WastewaterTreatmentInputs {
  wastewaterVolumeM3: number;
  initialPh: number;
  initialTurbidityNtu: number;
  initialColourHazen: number;
  chitosanDosageMgL: number;
  rapidMixDurationMin: number;
  rapidMixSpeedRpm: number;
  flocculationDurationMin: number;
  flocculationSpeedRpm: number;
  settlingDurationMin: number;
  // Optional user-measured final values for Mode B
  measuredFinalPh?: number;
  measuredFinalTurbidityNtu?: number;
  measuredFinalColourHazen?: number;
}

export interface WastewaterTreatmentResults {
  isSimulated: boolean;
  finalPh: number;
  finalTurbidityNtu: number;
  finalColourHazen: number;
  turbidityReductionPercent: number;
  colourReductionPercent: number;
  chitosanRequiredKg: number;
  flocSettlingVelocityCmMin: number;
  sludgeVolumeEstimateL: number;
  phDeviation: number;
  performanceGrade: 'Optimal' | 'Acceptable' | 'Sub-optimal' | 'Under-dosed' | 'Over-dosed';
}

export interface ExperimentalLabRecord {
  id: string;
  sampleId: string;
  batchId: string;
  timestamp: string;
  effluentSource: string;
  chitosanDosageMgL: number;
  initialPh: number;
  finalPh: number;
  initialTurbidityNtu: number;
  finalTurbidityNtu: number;
  turbidityRemovalPercent: number;
  initialColourHazen: number;
  finalColourHazen: number;
  colourRemovalPercent: number;
  settlingTimeMin: number;
  codInitialMgL?: number;
  codFinalMgL?: number;
  codRemovalPercent?: number;
  operator: string;
  notes: string;
  isVerified: boolean;
}

export interface OperatingCostsInputs {
  shellCollectionAndTransportInr: number;
  chemicalsAndConsumablesInr: number; // NaOH, HCl, organic acids, wash water
  waterAndEnergyInr: number; // electricity, thermal drying, pumping
  labourAndMaintenanceInr: number;
  otherOperatingCostsInr: number;
  chitosanMarketPricePerKgInr: number; // editable market benchmark
  // Commercial coagulants comparison
  commercialCoagulantName: string;
  commercialCoagulantPricePerKgInr: number;
  commercialCoagulantDosageMgL: number;
  capitalExpenditureInr?: number;
  depreciationYears?: number;
}

export interface EconomicOutputs {
  totalOperatingCostInr: number;
  productionCostPerKgInr: number;
  chitosanChemicalCostPerM3TreatedInr: number;
  commercialCoagulantCostPerM3TreatedInr: number;
  chemicalCostDeltaPerM3Inr: number;
  chemicalCostDeltaPercent: number;
  totalBatchChitosanConsumptionKg: number;
  batchChemicalExpenditureInr: number;
}

export interface SustainabilityMetrics {
  feedstockDivertedFromLandfillKg: number;
  dryBioresourceRecoveredKg: number;
  cleanWaterProducedEstimateM3: number;
  sludgeMassProducedKg: number;
  acidicEffluentGeneratedL: number;
  alkalineEffluentGeneratedL: number;
  rinseWaterRecycledPercent: number;
  circularityScorePercent: number; // composite index
}

export interface SimulationEventLog {
  id: string;
  timestamp: string;
  stageId: number;
  stageName: string;
  eventType: 'info' | 'action' | 'warning' | 'success';
  message: string;
}
