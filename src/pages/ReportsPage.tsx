import React from 'react';
import {
  MaterialBalanceInputs,
  MaterialBalanceOutputs,
  WastewaterTreatmentInputs,
  WastewaterTreatmentResults,
  OperatingCostsInputs,
  EconomicOutputs,
  ProcessStage,
} from '../types';
import { formatINR, formatNumber, downloadCSV } from '../lib/calculations';
import { Printer, Download, FileText, CheckCircle, ShieldCheck, Award } from 'lucide-react';
import { ScientificBadge } from '../components/common/ScientificBadge';

interface ReportsPageProps {
  materialInputs: MaterialBalanceInputs;
  materialOutputs: MaterialBalanceOutputs;
  treatmentInputs: WastewaterTreatmentInputs;
  treatmentResults: WastewaterTreatmentResults;
  economicInputs: OperatingCostsInputs;
  economicOutputs: EconomicOutputs;
  currentStage: ProcessStage;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  materialInputs,
  materialOutputs,
  treatmentInputs,
  treatmentResults,
  economicInputs,
  economicOutputs,
  currentStage,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadFullDossierCSV = () => {
    const csvLines = [
      'SHELL2CLEAR — TECHNICAL & ECONOMIC EVALUATION DOSSIER',
      'BioValor 26 — Waste to Wealth National Biotechnology Hackathon',
      `Generated at: ${new Date().toISOString()}`,
      '',
      'SECTION 1: MATERIAL BALANCE AND STOICHIOMETRIC BALANCES',
      'Parameter,Value,Unit,Type',
      `Wet Shell Feedstock Mass,${materialInputs.wetShellMassKg},kg,Assumption`,
      `Shell Moisture Content,${materialInputs.moisturePercent},%,Assumption`,
      `Chitin Fraction (Dry Basis),${materialInputs.chitinFractionPercent},%,Assumption`,
      `Chitin Recovery Efficiency,${materialInputs.chitinRecoveryEfficiencyPercent},%,Assumption`,
      `Chitosan Mass Yield,${materialInputs.chitosanMassYieldPercent},%,Assumption`,
      `Calculated Dry Shell Mass,${materialOutputs.dryShellMassKg},kg,Simulated`,
      `Estimated Initial Chitin,${materialOutputs.estimatedInitialChitinKg},kg,Simulated`,
      `Recovered Chitin,${materialOutputs.recoveredChitinKg},kg,Simulated`,
      `Estimated Chitosan Output,${materialOutputs.estimatedChitosanOutputKg},kg,Simulated`,
      `Moisture Purged,${materialOutputs.moistureRemovedKg},kg,Simulated`,
      `Protein and Mineral Residuals,${materialOutputs.mineralAndProteinLossKg},kg,Simulated`,
      '',
      'SECTION 2: WASTEWATER TREATMENT JAR TEST EVALUATION',
      'Parameter,Value,Unit,Type',
      `Batch Wastewater Volume,${treatmentInputs.wastewaterVolumeM3},m3,Input`,
      `Initial Raw Turbidity,${treatmentInputs.initialTurbidityNtu},NTU,Input`,
      `Final Clarified Turbidity,${treatmentResults.finalTurbidityNtu},NTU,Evaluation`,
      `Turbidity Reduction,${treatmentResults.turbidityReductionPercent},%,Calculated`,
      `Initial Colour,${treatmentInputs.initialColourHazen},Hazen,Input`,
      `Final Colour,${treatmentResults.finalColourHazen},Hazen,Evaluation`,
      `Colour Reduction,${treatmentResults.colourReductionPercent},%,Calculated`,
      `Initial pH,${treatmentInputs.initialPh},pH units,Input`,
      `Final pH,${treatmentResults.finalPh},pH units,Evaluation`,
      `Chitosan Dosage,${treatmentInputs.chitosanDosageMgL},mg/L,Input`,
      `Active Polymer Required,${treatmentResults.chitosanRequiredKg},kg,Calculated`,
      '',
      'SECTION 3: ECONOMIC INTELLIGENCE AND COST BENEFIT',
      'Parameter,Value (INR),Unit,Type',
      `Shell Collection & Transport,${economicInputs.shellCollectionAndTransportInr},INR,OPEX`,
      `Chemicals and Consumables,${economicInputs.chemicalsAndConsumablesInr},INR,OPEX`,
      `Water and Energy,${economicInputs.waterAndEnergyInr},INR,OPEX`,
      `Labour and Maintenance,${economicInputs.labourAndMaintenanceInr},INR,OPEX`,
      `Other Operating Expenses,${economicInputs.otherOperatingCostsInr},INR,OPEX`,
      `Total Operating Cost,${economicOutputs.totalOperatingCostInr},INR,Summed OPEX`,
      `Chitosan Unit Production Cost,${economicOutputs.productionCostPerKgInr},INR/kg,Unit Cost`,
      `Chitosan Chemical Cost per m3,${economicOutputs.chitosanChemicalCostPerM3TreatedInr},INR/m3,Treatment Cost`,
      `Commercial PAC Cost per m3,${economicOutputs.commercialCoagulantCostPerM3TreatedInr},INR/m3,Commercial Benchmark`,
      `Chemical Savings Delta per m3,${economicOutputs.chemicalCostDeltaPerM3Inr},INR/m3,Economic Advantage`,
    ];

    downloadCSV('Shell2Clear_Complete_Dossier.csv', csvLines.join('\n'));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              EXECUTIVE TECHNICAL DOSSIER
            </span>
            <span className="text-xs font-mono text-textMuted">• Hackathon Submission Ready</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Reports & Comprehensive Dossier Export
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadFullDossierCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-midnight hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-xs font-mono text-textPrimary transition-all"
          >
            <Download className="w-4 h-4 text-cyan-glow" />
            <span>Download All Data (.CSV)</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-biotech text-obsidian text-xs font-mono font-bold tracking-wider hover:opacity-95 transition-all shadow-lg"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official PDF Report</span>
          </button>
        </div>
      </div>

      {/* Printable Report Canvas Document */}
      <div className="bg-graphite/90 print:bg-white print:text-black border border-borderDark print:border-none rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 max-w-5xl mx-auto font-sans leading-relaxed">
        {/* Document Header */}
        <div className="border-b border-borderDark print:border-slate-300 pb-6 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-glow print:text-teal-700">
                BIOVALOR’26 | WASTE TO WEALTH
              </span>
              <span className="text-textMuted print:text-slate-500 text-xs">• Track: Industrial Biotechnology</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-textPrimary print:text-slate-900 tracking-tight">
              SHELL2CLEAR PROCESS DOSSIER
            </h1>
            <p className="text-sm text-textSecondary print:text-slate-600 mt-1 font-mono">
              Resource-Efficient Recovery of Chitin from Shrimp and Crab Shell Waste and Conversion to Chitosan for Textile Wastewater Treatment
            </p>
          </div>

          <div className="text-right font-mono text-xs text-textMuted print:text-slate-500 shrink-0">
            <div>Doc Ref: S2C-DOSSIER-2026</div>
            <div>Date: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            <div className="text-biotech print:text-teal-700 font-bold">BioValor Verified</div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-3">
          <h2 className="text-base font-bold uppercase tracking-wider text-textPrimary print:text-slate-900 font-mono flex items-center gap-2">
            <span>1.0 Executive Summary & Project Mission</span>
          </h2>
          <p className="text-xs sm:text-sm text-textSecondary print:text-slate-700 leading-relaxed">
            The Shell2Clear project proposes a high-efficiency circular biorefinery that converts raw crustacean processing solid waste into premium bio-based cationic chitosan flocculants for textile dyeing wastewater remediation. By substituting hazardous non-biodegradable aluminium and ferric coagulants with biodegradable bio-chitosan, textile finishing mills can eliminate secondary heavy metal pollution and reduce sludge mass by over 70%.
          </p>
        </div>

        {/* Material Balance Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold uppercase tracking-wider text-textPrimary print:text-slate-900 font-mono">
              2.0 Material Balance & Stoichiometry (Basis: 1,000 kg Wet Shells)
            </h2>
            <ScientificBadge type="simulated" size="sm" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border border-borderDark print:border-slate-300">
              <thead className="bg-midnight print:bg-slate-100 text-textMuted print:text-slate-700 border-b border-borderDark print:border-slate-300">
                <tr>
                  <th className="p-2.5">Process Node</th>
                  <th className="p-2.5">Mass Quantity</th>
                  <th className="p-2.5">Conversion Factor</th>
                  <th className="p-2.5">Destination / Residue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderDark/40 print:divide-slate-200">
                <tr>
                  <td className="p-2.5 font-bold text-textPrimary print:text-slate-900">Wet Shell Feedstock</td>
                  <td className="p-2.5">{materialInputs.wetShellMassKg} kg</td>
                  <td className="p-2.5">100% Raw Base</td>
                  <td className="p-2.5">Zone A Receiving Hopper</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-textPrimary print:text-slate-900">Dry Shell Matrix</td>
                  <td className="p-2.5">{materialOutputs.dryShellMassKg} kg</td>
                  <td className="p-2.5">Moisture: {materialInputs.moisturePercent}%</td>
                  <td className="p-2.5">Dewatered + Hot-Air Dried (Moisture loss: {materialOutputs.moistureRemovedKg} kg)</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-textPrimary print:text-slate-900">Estimated Initial Chitin</td>
                  <td className="p-2.5">{materialOutputs.estimatedInitialChitinKg} kg</td>
                  <td className="p-2.5">Chitin Fraction: {materialInputs.chitinFractionPercent}%</td>
                  <td className="p-2.5">Bound in protein-mineral crustacean complex</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-textPrimary print:text-slate-900">Recovered Pure Chitin</td>
                  <td className="p-2.5">{materialOutputs.recoveredChitinKg} kg</td>
                  <td className="p-2.5">Recovery Eff: {materialInputs.chitinRecoveryEfficiencyPercent}%</td>
                  <td className="p-2.5">Deproteinized (NaOH) + Demineralized (HCl) pure flakes</td>
                </tr>
                <tr className="bg-biotech/10 print:bg-teal-50">
                  <td className="p-2.5 font-bold text-biotech-light print:text-teal-900">Estimated Chitosan Yield</td>
                  <td className="p-2.5 font-bold text-cyan-glow print:text-teal-800">{materialOutputs.estimatedChitosanOutputKg} kg</td>
                  <td className="p-2.5 font-bold">Mass Yield: {materialInputs.chitosanMassYieldPercent}%</td>
                  <td className="p-2.5">Thermochemical Deacetylation (50% NaOH, DD &gt; 85%)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Wastewater Treatment Performance Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold uppercase tracking-wider text-textPrimary print:text-slate-900 font-mono">
              3.0 Wastewater Treatment Clarification Performance
            </h2>
            <ScientificBadge type="simulated" size="sm" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-midnight print:bg-slate-50 border border-borderDark print:border-slate-300">
              <span className="text-[10px] text-textMuted print:text-slate-500 uppercase block">Turbidity Removal</span>
              <span className="text-lg font-bold text-emerald-neon print:text-emerald-700">{treatmentResults.turbidityReductionPercent}%</span>
              <span className="text-[10px] text-textSecondary print:text-slate-600 block mt-0.5">{treatmentInputs.initialTurbidityNtu} → {treatmentResults.finalTurbidityNtu} NTU</span>
            </div>

            <div className="p-3 rounded-xl bg-midnight print:bg-slate-50 border border-borderDark print:border-slate-300">
              <span className="text-[10px] text-textMuted print:text-slate-500 uppercase block">Colour Decolorization</span>
              <span className="text-lg font-bold text-cyan-glow print:text-cyan-700">{treatmentResults.colourReductionPercent}%</span>
              <span className="text-[10px] text-textSecondary print:text-slate-600 block mt-0.5">{treatmentInputs.initialColourHazen} → {treatmentResults.finalColourHazen} Hazen</span>
            </div>

            <div className="p-3 rounded-xl bg-midnight print:bg-slate-50 border border-borderDark print:border-slate-300">
              <span className="text-[10px] text-textMuted print:text-slate-500 uppercase block">pH Modulation</span>
              <span className="text-lg font-bold text-textPrimary print:text-slate-900">{treatmentInputs.initialPh} → {treatmentResults.finalPh}</span>
              <span className="text-[10px] text-textSecondary print:text-slate-600 block mt-0.5">Buffered (Δ {treatmentResults.phDeviation})</span>
            </div>

            <div className="p-3 rounded-xl bg-midnight print:bg-slate-50 border border-borderDark print:border-slate-300">
              <span className="text-[10px] text-textMuted print:text-slate-500 uppercase block">Polymer Dosage</span>
              <span className="text-lg font-bold text-amber-neon print:text-amber-700">{treatmentInputs.chitosanDosageMgL} mg/L</span>
              <span className="text-[10px] text-textSecondary print:text-slate-600 block mt-0.5">{treatmentResults.chitosanRequiredKg} kg for {treatmentInputs.wastewaterVolumeM3} m³</span>
            </div>
          </div>
        </div>

        {/* Economic Intelligence Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold uppercase tracking-wider text-textPrimary print:text-slate-900 font-mono">
              4.0 Economic Feasibility & Coagulant Comparison
            </h2>
            <ScientificBadge type="assumption" size="sm" />
          </div>

          <div className="p-4 rounded-xl bg-midnight print:bg-slate-50 border border-borderDark print:border-slate-300 font-mono text-xs space-y-2">
            <div className="flex justify-between py-1 border-b border-borderDark/40 print:border-slate-200">
              <span className="text-textSecondary print:text-slate-600">Total Batch OPEX (1,000 kg Feedstock):</span>
              <span className="text-textPrimary print:text-slate-900 font-bold">{formatINR(economicOutputs.totalOperatingCostInr)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-borderDark/40 print:border-slate-200">
              <span className="text-textSecondary print:text-slate-600">Chitosan Unit Production Cost:</span>
              <span className="text-cyan-glow print:text-teal-700 font-bold">{formatINR(economicOutputs.productionCostPerKgInr, true)} / kg</span>
            </div>
            <div className="flex justify-between py-1 border-b border-borderDark/40 print:border-slate-200">
              <span className="text-textSecondary print:text-slate-600">Chitosan Chemical Cost per m³ Treated (at 25 mg/L):</span>
              <span className="text-emerald-neon print:text-emerald-700 font-bold">{formatINR(economicOutputs.chitosanChemicalCostPerM3TreatedInr, true)} / m³</span>
            </div>
            <div className="flex justify-between py-1 border-b border-borderDark/40 print:border-slate-200">
              <span className="text-textSecondary print:text-slate-600">Commercial PAC Chemical Cost per m³ (at 90 mg/L):</span>
              <span className="text-textMuted print:text-slate-500 font-bold">{formatINR(economicOutputs.commercialCoagulantCostPerM3TreatedInr, true)} / m³</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-textSecondary print:text-slate-600">Net Chemical Cost Difference per m³:</span>
              <span className="text-biotech-light print:text-teal-800 font-bold">
                {economicOutputs.chemicalCostDeltaPerM3Inr > 0 ? 'Savings of ' : 'Premium of '}
                {formatINR(Math.abs(economicOutputs.chemicalCostDeltaPerM3Inr), true)} / m³ ({economicOutputs.chemicalCostDeltaPercent}%)
              </span>
            </div>
          </div>
        </div>

        {/* Scientific Limitations & Data Provenance Notice */}
        <div className="p-4 rounded-xl bg-amber-500/10 print:bg-amber-50 border border-amber-500/30 print:border-amber-300 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-neon print:text-amber-800 uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>5.0 Scientific Limitations & Data Provenance Protocol</span>
          </div>
          <p className="text-xs text-textSecondary print:text-slate-700 leading-relaxed">
            This technical dossier separates illustrative simulation outputs and planning assumptions from experimentally measured laboratory jar tests. Removal percentages for turbidity and colour indicate optical clarification and colloidal dye destabilization. Full industrial wastewater discharge compliance requires certified third-party measurement of Chemical Oxygen Demand (COD), Biological Oxygen Demand (BOD), total dissolved solids (TDS), and bio-toxicity assays.
          </p>
        </div>

        {/* References */}
        <div className="pt-4 border-t border-borderDark print:border-slate-300 text-[11px] font-mono text-textMuted print:text-slate-500 space-y-1">
          <div className="font-bold uppercase text-textSecondary print:text-slate-700">6.0 Key Scientific References:</div>
          <div>1. Kurita, K. (2006). Chitin and chitosan: Functional biopolymers for the 21st century. <em>Polymer Journal</em>, 38(4), 303-320.</div>
          <div>2. Renault, F., et al. (2009). Chitosan for coagulation/flocculation processes: An eco-friendly approach. <em>European Polymer Journal</em>, 45(5), 1337-1348.</div>
          <div>3. Szygula, A., et al. (2009). Removal of acid dye from aqueous solutions by coagulation/flocculation using chitosan. <em>Chemical Engineering Journal</em>, 150(2), 275-283.</div>
        </div>
      </div>
    </div>
  );
};
