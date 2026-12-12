import { MaterialBalanceInputs, MaterialBalanceOutputs } from '../types';

export const DEFAULT_MATERIAL_BALANCE_INPUTS: MaterialBalanceInputs = {
  wetShellMassKg: 1000,
  moisturePercent: 30,
  chitinFractionPercent: 35,
  chitinRecoveryEfficiencyPercent: 60,
  chitosanMassYieldPercent: 85,
};

/**
 * Calculates deterministic material balance for shell-to-chitosan process.
 * All mathematical formulations adhere to standard bioprocess stoichiometric conservation.
 */
export function calculateMaterialBalance(inputs: MaterialBalanceInputs): MaterialBalanceOutputs {
  const wetMass = Math.max(0, inputs.wetShellMassKg || 0);
  const moistureFrac = Math.min(100, Math.max(0, inputs.moisturePercent || 0)) / 100;
  const chitinFrac = Math.min(100, Math.max(0, inputs.chitinFractionPercent || 0)) / 100;
  const recoveryEff = Math.min(100, Math.max(0, inputs.chitinRecoveryEfficiencyPercent || 0)) / 100;
  const chitosanYield = Math.min(100, Math.max(0, inputs.chitosanMassYieldPercent || 0)) / 100;

  // Formula 1: Dry shell mass = Wet shell mass * (1 - Moisture fraction)
  const dryShellMassKg = wetMass * (1 - moistureFrac);

  // Formula 2: Estimated initial chitin = Dry shell mass * Chitin fraction
  const estimatedInitialChitinKg = dryShellMassKg * chitinFrac;

  // Formula 3: Recovered chitin = Estimated initial chitin * Chitin recovery efficiency
  const recoveredChitinKg = estimatedInitialChitinKg * recoveryEff;

  // Formula 4: Estimated chitosan output = Recovered chitin * Chitosan mass yield
  const estimatedChitosanOutputKg = recoveredChitinKg * chitosanYield;

  // By-products and loss streams
  const moistureRemovedKg = wetMass * moistureFrac;
  const mineralAndProteinLossKg = Math.max(0, dryShellMassKg - recoveredChitinKg);
  // Acetyl groups lost during deacetylation (approx 15-20% molar mass change from chitin to chitosan)
  const acetylGroupLossKg = Math.max(0, recoveredChitinKg - estimatedChitosanOutputKg);

  const overallBiomassConversionEfficiencyPercent = wetMass > 0 
    ? (estimatedChitosanOutputKg / wetMass) * 100 
    : 0;

  return {
    dryShellMassKg: Number(dryShellMassKg.toFixed(2)),
    estimatedInitialChitinKg: Number(estimatedInitialChitinKg.toFixed(2)),
    recoveredChitinKg: Number(recoveredChitinKg.toFixed(2)),
    estimatedChitosanOutputKg: Number(estimatedChitosanOutputKg.toFixed(2)),
    moistureRemovedKg: Number(moistureRemovedKg.toFixed(2)),
    mineralAndProteinLossKg: Number(mineralAndProteinLossKg.toFixed(2)),
    acetylGroupLossKg: Number(acetylGroupLossKg.toFixed(2)),
    overallBiomassConversionEfficiencyPercent: Number(overallBiomassConversionEfficiencyPercent.toFixed(2)),
  };
}
