import { OperatingCostsInputs, EconomicOutputs } from '../types';

export const DEFAULT_OPERATING_COSTS: OperatingCostsInputs = {
  shellCollectionAndTransportInr: 12500, // For 1000 kg wet shells
  chemicalsAndConsumablesInr: 18400,    // NaOH, HCl, Acetic Acid, Deionized wash water
  waterAndEnergyInr: 14200,             // Heating, vacuum drying, milling, pumping
  labourAndMaintenanceInr: 16000,       // Process technicians & preventive maintenance
  otherOperatingCostsInr: 5800,         // QA testing, PPE, waste disposal
  chitosanMarketPricePerKgInr: 750,     // Representative commercial value for tech-grade chitosan (₹600 - ₹950/kg)
  commercialCoagulantName: 'Poly-Aluminium Chloride (PAC 30%)',
  commercialCoagulantPricePerKgInr: 45, // Commercial benchmark ₹40-50/kg
  commercialCoagulantDosageMgL: 90,     // Typical inorganic dose required is 3x to 4x higher than bio-coagulant
  capitalExpenditureInr: 850000,
  depreciationYears: 5,
};

/**
 * Formats numbers as Indian Rupee (₹) currency strings
 * e.g., ₹1,24,950 or ₹12.50
 */
export function formatINR(amount: number, showDecimals: boolean = false): string {
  if (isNaN(amount) || amount === null || amount === undefined) return '₹0';
  const rounded = showDecimals ? amount.toFixed(2) : Math.round(amount).toString();
  const parts = rounded.split('.');
  let integerPart = parts[0];
  const decimalPart = parts.length > 1 ? '.' + parts[1] : '';

  const isNegative = integerPart.startsWith('-');
  if (isNegative) integerPart = integerPart.substring(1);

  // Indian number formatting: last 3 digits, then groups of 2 digits
  let lastThree = integerPart.substring(integerPart.length - 3);
  const otherNumbers = integerPart.substring(0, integerPart.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formattedInteger = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

  return `${isNegative ? '-' : ''}₹${formattedInteger}${decimalPart}`;
}

/**
 * Calculates full economic intelligence and chemical cost comparison per m3 treated.
 */
export function calculateEconomics(
  inputs: OperatingCostsInputs,
  chitosanProducedKg: number,
  wastewaterTreatedM3: number,
  chitosanDosageMgL: number
): EconomicOutputs {
  const opexCategories = [
    inputs.shellCollectionAndTransportInr || 0,
    inputs.chemicalsAndConsumablesInr || 0,
    inputs.waterAndEnergyInr || 0,
    inputs.labourAndMaintenanceInr || 0,
    inputs.otherOperatingCostsInr || 0,
  ];

  // Formula 1: Total operating cost = Sum of operating-cost categories
  const totalOperatingCostInr = opexCategories.reduce((acc, curr) => acc + curr, 0);

  // Formula 2: Production cost per kg = Total production cost / Chitosan output
  const productionCostPerKgInr = chitosanProducedKg > 0 
    ? Number((totalOperatingCostInr / chitosanProducedKg).toFixed(2)) 
    : 0;

  // Formula 3: Chitosan consumption (kg) = Wastewater volume (m3) * Dosage (mg/L) / 1000
  const totalBatchChitosanConsumptionKg = Number(((wastewaterTreatedM3 * chitosanDosageMgL) / 1000).toFixed(3));

  // Formula 4: Chitosan chemical cost per m3 = Dosage (mg/L) * Chitosan price (₹/kg) / 1000
  // Note: Using market benchmark or in-house unit production cost if preferred
  const priceToUse = inputs.chitosanMarketPricePerKgInr || 750;
  const chitosanChemicalCostPerM3TreatedInr = Number(((chitosanDosageMgL * priceToUse) / 1000).toFixed(2));

  // Commercial coagulant cost per m3 = Dosage * Price / 1000
  const commDosage = inputs.commercialCoagulantDosageMgL || 90;
  const commPrice = inputs.commercialCoagulantPricePerKgInr || 45;
  const commercialCoagulantCostPerM3TreatedInr = Number(((commDosage * commPrice) / 1000).toFixed(2));

  // Cost difference
  const chemicalCostDeltaPerM3Inr = Number((commercialCoagulantCostPerM3TreatedInr - chitosanChemicalCostPerM3TreatedInr).toFixed(2));
  const chemicalCostDeltaPercent = commercialCoagulantCostPerM3TreatedInr > 0
    ? Number(((chemicalCostDeltaPerM3Inr / commercialCoagulantCostPerM3TreatedInr) * 100).toFixed(1))
    : 0;

  const batchChemicalExpenditureInr = Number((totalBatchChitosanConsumptionKg * priceToUse).toFixed(2));

  return {
    totalOperatingCostInr,
    productionCostPerKgInr,
    chitosanChemicalCostPerM3TreatedInr,
    commercialCoagulantCostPerM3TreatedInr,
    chemicalCostDeltaPerM3Inr,
    chemicalCostDeltaPercent,
    totalBatchChitosanConsumptionKg,
    batchChemicalExpenditureInr,
  };
}
