import { WastewaterTreatmentInputs, WastewaterTreatmentResults } from '../types';

export const DEFAULT_TREATMENT_INPUTS: WastewaterTreatmentInputs = {
  wastewaterVolumeM3: 50, // 50 m3 batch
  initialPh: 8.8, // Typical textile alkaline reactive dye effluent
  initialTurbidityNtu: 240,
  initialColourHazen: 580,
  chitosanDosageMgL: 25,
  rapidMixDurationMin: 2,
  rapidMixSpeedRpm: 180,
  flocculationDurationMin: 15,
  flocculationSpeedRpm: 35,
  settlingDurationMin: 30,
};

/**
 * Calculates percentage removal safely.
 * Returns 0 if initial is zero or invalid.
 */
export function calculateRemovalPercentage(initial: number, final: number): number {
  if (!initial || initial <= 0) return 0;
  if (final < 0) return 0;
  const removal = ((initial - final) / initial) * 100;
  return Number(Math.max(0, Math.min(100, removal)).toFixed(2));
}

/**
 * Evaluates Wastewater Treatment.
 * Supports Mode A (illustrative biopolymer dosage-response model)
 * and Mode B (user-entered experimental measurements).
 */
export function evaluateWastewaterTreatment(
  inputs: WastewaterTreatmentInputs,
  mode: 'illustrative' | 'experimental'
): WastewaterTreatmentResults {
  const volM3 = Math.max(0, inputs.wastewaterVolumeM3 || 0);
  const dosageMgL = Math.max(0, inputs.chitosanDosageMgL || 0);
  const initTurb = Math.max(0, inputs.initialTurbidityNtu || 0);
  const initCol = Math.max(0, inputs.initialColourHazen || 0);
  const initPh = inputs.initialPh || 7.0;

  // Chitosan mass required in kg = Volume (m3) * Dosage (mg/L) / 1000
  // Since 1 m3 = 1000 L, Dosage in mg/L * 1000 L = mg/m3 / 1,000,000 = kg/m3 => (vol * dosage)/1000
  const chitosanRequiredKg = Number(((volM3 * dosageMgL) / 1000).toFixed(3));

  if (mode === 'experimental' && inputs.measuredFinalTurbidityNtu !== undefined) {
    const finalTurb = Math.max(0, inputs.measuredFinalTurbidityNtu);
    const finalCol = inputs.measuredFinalColourHazen !== undefined ? Math.max(0, inputs.measuredFinalColourHazen) : initCol * 0.3;
    const finalPh = inputs.measuredFinalPh !== undefined ? inputs.measuredFinalPh : initPh;

    const turbRed = calculateRemovalPercentage(initTurb, finalTurb);
    const colRed = calculateRemovalPercentage(initCol, finalCol);

    let performanceGrade: WastewaterTreatmentResults['performanceGrade'] = 'Acceptable';
    if (turbRed >= 85 && colRed >= 80) performanceGrade = 'Optimal';
    else if (turbRed < 60) performanceGrade = 'Sub-optimal';

    return {
      isSimulated: false,
      finalPh: Number(finalPh.toFixed(2)),
      finalTurbidityNtu: Number(finalTurb.toFixed(2)),
      finalColourHazen: Number(finalCol.toFixed(2)),
      turbidityReductionPercent: turbRed,
      colourReductionPercent: colRed,
      chitosanRequiredKg,
      flocSettlingVelocityCmMin: 2.8,
      sludgeVolumeEstimateL: Number((volM3 * 18.5).toFixed(1)),
      phDeviation: Number(Math.abs(finalPh - initPh).toFixed(2)),
      performanceGrade,
    };
  }

  // MODE A — ILLUSTRATIVE SIMULATION MODEL
  // Based on typical polycationic bridge-flocculation kinetics:
  // Optimum dosage range is ~20 - 35 mg/L for 200-300 NTU.
  // Overdosing (>55 mg/L) causes steric hindrance and charge reversal (restabilization).
  const optimalDosage = 26;
  const doseRatio = dosageMgL / optimalDosage;
  
  let theoreticalRemovalFraction = 0;
  if (doseRatio <= 1) {
    // Sharp improvement with dosage
    theoreticalRemovalFraction = 0.92 * Math.pow(doseRatio, 0.72);
  } else {
    // Peak at optimal, slight decay with severe overdosing (restabilization)
    theoreticalRemovalFraction = 0.92 * Math.exp(-0.15 * (doseRatio - 1));
  }

  // Mixing impact: optimal rapid mix ~180 rpm for 2 min, floc mix ~35 rpm for 15 min
  const mixEfficiency = (inputs.rapidMixDurationMin >= 1.5 && inputs.flocculationDurationMin >= 12) ? 1.0 : 0.82;
  const settlingEfficiency = Math.min(1.0, inputs.settlingDurationMin / 30);

  const netTurbidityEff = Math.min(0.95, Math.max(0.1, theoreticalRemovalFraction * mixEfficiency * settlingEfficiency));
  const netColourEff = Math.min(0.91, Math.max(0.08, (netTurbidityEff * 0.94)));

  const finalTurbidityNtu = Number((initTurb * (1 - netTurbidityEff)).toFixed(1));
  const finalColourHazen = Number((initCol * (1 - netColourEff)).toFixed(1));

  // Chitosan slightly buffers alkaline water towards mild neutral (due to protonated amino groups NH3+)
  const finalPh = Number((initPh > 8.0 ? initPh - 0.55 : initPh - 0.2).toFixed(2));

  const turbidityReductionPercent = calculateRemovalPercentage(initTurb, finalTurbidityNtu);
  const colourReductionPercent = calculateRemovalPercentage(initCol, finalColourHazen);

  let performanceGrade: WastewaterTreatmentResults['performanceGrade'] = 'Acceptable';
  if (dosageMgL < 12) performanceGrade = 'Under-dosed';
  else if (dosageMgL > 55) performanceGrade = 'Over-dosed';
  else if (turbidityReductionPercent >= 88) performanceGrade = 'Optimal';
  else performanceGrade = 'Acceptable';

  // Settling velocity (cm/min) based on floc density
  const flocSettlingVelocityCmMin = Number((2.4 + (dosageMgL > 15 ? 0.8 : 0)).toFixed(2));
  // Sludge volume (approx 15-25 L per m3 depending on solids removed)
  const sludgeVolumeEstimateL = Number((volM3 * (12 + (initTurb * 0.04))).toFixed(1));

  return {
    isSimulated: true,
    finalPh,
    finalTurbidityNtu,
    finalColourHazen,
    turbidityReductionPercent,
    colourReductionPercent,
    chitosanRequiredKg,
    flocSettlingVelocityCmMin,
    sludgeVolumeEstimateL,
    phDeviation: Number(Math.abs(finalPh - initPh).toFixed(2)),
    performanceGrade,
  };
}
