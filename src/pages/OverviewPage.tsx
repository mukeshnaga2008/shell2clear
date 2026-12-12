import React from 'react';
import {
  MaterialBalanceOutputs,
  WastewaterTreatmentResults,
  EconomicOutputs,
  ProcessStage,
  OperatingCostsInputs,
  MaterialBalanceInputs,
  WastewaterTreatmentInputs,
} from '../types';
import { KpiCard } from '../components/common/KpiCard';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { StageControlBar } from '../components/simulation/StageControlBar';
import { ProcessTimeline } from '../components/simulation/ProcessTimeline';
import { CircularProcessRing } from '../components/visuals/CircularProcessRing';
import { formatINR, formatNumber } from '../lib/calculations';
import {
  Scale,
  Sparkles,
  Droplets,
  Coins,
  Recycle,
  Activity,
  Layers,
  ArrowRight,
  TrendingDown,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface OverviewPageProps {
  materialInputs: MaterialBalanceInputs;
  materialOutputs: MaterialBalanceOutputs;
  treatmentInputs: WastewaterTreatmentInputs;
  treatmentResults: WastewaterTreatmentResults;
  economicInputs: OperatingCostsInputs;
  economicOutputs: EconomicOutputs;
  currentStage: ProcessStage;
  currentStageIndex: number;
  totalStages: number;
  overallProgress: number;
  isPlaying: boolean;
  speedMultiplier: number;
  flowAnimationEnabled: boolean;
  onStart: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onSetSpeed: (speed: number) => void;
  onToggleFlowAnimation: () => void;
  onSelectStageIndex: (index: number) => void;
  stages: ProcessStage[];
  onNavigateToPage: (page: any) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  materialInputs,
  materialOutputs,
  treatmentInputs,
  treatmentResults,
  economicInputs,
  economicOutputs,
  currentStage,
  currentStageIndex,
  totalStages,
  overallProgress,
  isPlaying,
  speedMultiplier,
  flowAnimationEnabled,
  onStart,
  onPause,
  onNext,
  onPrevious,
  onReset,
  onSetSpeed,
  onToggleFlowAnimation,
  onSelectStageIndex,
  stages,
  onNavigateToPage,
}) => {
  // Material flow breakdown for chart
  const materialFlowData = [
    { name: 'Wet Feed', mass: materialInputs.wetShellMassKg, fill: '#FFBF69' },
    { name: 'Dry Shell', mass: materialOutputs.dryShellMassKg, fill: '#FFA534' },
    { name: 'Init Chitin', mass: materialOutputs.estimatedInitialChitinKg, fill: '#00D6B0' },
    { name: 'Rec Chitin', mass: materialOutputs.recoveredChitinKg, fill: '#00B092' },
    { name: 'Chitosan', mass: materialOutputs.estimatedChitosanOutputKg, fill: '#32E6FF' },
  ];

  // OPEX breakdown pie chart data
  const opexData = [
    { name: 'Shell Transport', value: economicInputs.shellCollectionAndTransportInr, color: '#FFBF69' },
    { name: 'Chemicals (NaOH/HCl)', value: economicInputs.chemicalsAndConsumablesInr, color: '#00D6B0' },
    { name: 'Water & Energy', value: economicInputs.waterAndEnergyInr, color: '#32E6FF' },
    { name: 'Labour & Maintenance', value: economicInputs.labourAndMaintenanceInr, color: '#65FF9A' },
    { name: 'Other OPEX', value: economicInputs.otherOperatingCostsInr, color: '#A78BFA' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Illustrative Disclaimer Banner */}
      <IllustrativeBanner />

      {/* Main 8 KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Wet Shell Feed Mass"
          value={formatNumber(materialInputs.wetShellMassKg, 0)}
          unit="kg"
          badge="assumption"
          tooltip="Raw incoming crustacean carapace waste containing approx 30% moisture."
          status="normal"
          onClick={() => onNavigateToPage('material-balance')}
        />

        <KpiCard
          label="Dry Shell Mass"
          value={formatNumber(materialOutputs.dryShellMassKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Formula: Wet Mass × (1 - Moisture Fraction). Calculated dry biological matter."
          status="normal"
          onClick={() => onNavigateToPage('material-balance')}
        />

        <KpiCard
          label="Estimated Initial Chitin"
          value={formatNumber(materialOutputs.estimatedInitialChitinKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Formula: Dry Shell Mass × Chitin Fraction (35% standard marine basis)."
          status="normal"
          onClick={() => onNavigateToPage('material-balance')}
        />

        <KpiCard
          label="Recovered Pure Chitin"
          value={formatNumber(materialOutputs.recoveredChitinKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Formula: Initial Chitin × Chitin Recovery Efficiency (60% standard)."
          status="optimal"
          onClick={() => onNavigateToPage('material-balance')}
        />

        <KpiCard
          label="Estimated Chitosan Output"
          value={formatNumber(materialOutputs.estimatedChitosanOutputKg, 2)}
          unit="kg"
          badge="simulated"
          tooltip="Formula: Recovered Chitin × Chitosan Mass Yield (85% deacetylation yield)."
          status="optimal"
          trend="85% Mass Yield"
          trendPositive={true}
          onClick={() => onNavigateToPage('chitosan-production')}
        />

        <KpiCard
          label="Wastewater Batch Volume"
          value={formatNumber(treatmentInputs.wastewaterVolumeM3, 0)}
          unit="m³"
          badge="assumption"
          tooltip="Textile dyehouse equalization batch volume earmarked for bio-flocculation."
          status="normal"
          onClick={() => onNavigateToPage('wastewater')}
        />

        <KpiCard
          label="Chitosan Dosage"
          value={formatNumber(treatmentInputs.chitosanDosageMgL, 0)}
          unit="mg/L"
          badge="assumption"
          tooltip="Polycationic coagulant dose applied during flash mixing."
          status="optimal"
          subtext={`Req. ${treatmentResults.chitosanRequiredKg} kg active polymer`}
          onClick={() => onNavigateToPage('wastewater')}
        />

        <KpiCard
          label="Treatment Chemical Cost"
          value={formatINR(economicOutputs.chitosanChemicalCostPerM3TreatedInr, true)}
          unit="/m³"
          badge="simulated"
          tooltip="Formula: Dosage (mg/L) × Chitosan Price (₹/kg) / 1000. Chemical cost to clarify one cubic metre."
          status="optimal"
          trend={`${economicOutputs.chemicalCostDeltaPercent > 0 ? '-' : '+'}${Math.abs(economicOutputs.chemicalCostDeltaPercent)}% vs PAC`}
          trendPositive={economicOutputs.chemicalCostDeltaPercent > 0}
          onClick={() => onNavigateToPage('cost-intelligence')}
        />
      </div>

      {/* Primary Simulation Controls */}
      <StageControlBar
        currentStage={currentStage}
        currentStageIndex={currentStageIndex}
        totalStages={totalStages}
        isPlaying={isPlaying}
        speedMultiplier={speedMultiplier}
        flowAnimationEnabled={flowAnimationEnabled}
        onStart={onStart}
        onPause={onPause}
        onNext={onNext}
        onPrevious={onPrevious}
        onReset={onReset}
        onSetSpeed={onSetSpeed}
        onToggleFlowAnimation={onToggleFlowAnimation}
        onSelectStageIndex={onSelectStageIndex}
        stages={stages}
      />

      {/* 18-Stage Timeline */}
      <ProcessTimeline
        stages={stages}
        currentStageIndex={currentStageIndex}
        onSelectStage={onSelectStageIndex}
      />

      {/* Middle Grid: Material Stoichiometry Chart & Treatment Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Material Stoichiometric Degradation / Concentration Bar Chart */}
        <div className="lg:col-span-7 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-glow tracking-wider">
                  Biomass Recovery Continuum
                </span>
                <h3 className="text-base font-bold text-textPrimary">
                  Material Balance Progression (kg Mass)
                </h3>
              </div>
              <button
                onClick={() => onNavigateToPage('material-balance')}
                className="flex items-center gap-1 text-xs font-mono text-cyan-glow hover:underline"
              >
                Inspect Equations <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-textSecondary mb-4">
              Stepwise mass conservation across drying, deproteinization, demineralization, and thermo-deacetylation.
            </p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={materialFlowData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} />
                <YAxis stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} unit=" kg" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0B1424',
                    borderColor: '#1E324A',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                  }}
                />
                <Bar dataKey="mass" radius={[6, 6, 0, 0]}>
                  {materialFlowData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-borderDark/60 text-xs font-mono">
            <div>
              <span className="text-textMuted text-[10px] block">Moisture Purged</span>
              <span className="text-textPrimary font-bold">{materialOutputs.moistureRemovedKg} kg</span>
            </div>
            <div>
              <span className="text-textMuted text-[10px] block">Protein & Minerals</span>
              <span className="text-amber-neon font-bold">{materialOutputs.mineralAndProteinLossKg} kg</span>
            </div>
            <div>
              <span className="text-textMuted text-[10px] block">Net Bio-Conversion</span>
              <span className="text-biotech font-bold">{materialOutputs.overallBiomassConversionEfficiencyPercent}%</span>
            </div>
          </div>
        </div>

        {/* Right: Wastewater Treatment Quick Summary */}
        <div className="lg:col-span-5 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-neon tracking-wider">
                  Effluent Polishing Efficacy
                </span>
                <h3 className="text-base font-bold text-textPrimary">
                  Wastewater Clarification Snapshot
                </h3>
              </div>
              <button
                onClick={() => onNavigateToPage('wastewater')}
                className="flex items-center gap-1 text-xs font-mono text-emerald-neon hover:underline"
              >
                Jar Test Lab <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-textSecondary mb-4">
              Simulated response on {treatmentInputs.wastewaterVolumeM3} m³ reactive dye effluent at {treatmentInputs.chitosanDosageMgL} mg/L dose.
            </p>
          </div>

          {/* Before & After Comparison Pills */}
          <div className="space-y-3 my-2">
            <div className="p-3 rounded-xl bg-midnight border border-borderDark flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-textMuted uppercase block">Turbidity (NTU)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-bold text-critical line-through">{treatmentInputs.initialTurbidityNtu} NTU</span>
                  <span className="text-xs text-textMuted">→</span>
                  <span className="text-xl font-bold font-mono text-emerald-neon">{treatmentResults.finalTurbidityNtu} NTU</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold font-mono text-emerald-neon px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30">
                  {treatmentResults.turbidityReductionPercent}% Removal
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-midnight border border-borderDark flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-textMuted uppercase block">Colour (Pt-Co / Hazen)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-bold text-critical line-through">{treatmentInputs.initialColourHazen} Hazen</span>
                  <span className="text-xs text-textMuted">→</span>
                  <span className="text-xl font-bold font-mono text-cyan-glow">{treatmentResults.finalColourHazen} Hazen</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold font-mono text-cyan-glow px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30">
                  {treatmentResults.colourReductionPercent}% Decolorized
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-midnight border border-borderDark flex items-center justify-between font-mono text-xs">
              <span className="text-textSecondary">pH Profile (Separate Metric):</span>
              <span className="text-textPrimary font-bold">
                {treatmentInputs.initialPh} → {treatmentResults.finalPh} (Δ {treatmentResults.phDeviation})
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-borderDark/60 flex items-center justify-between text-[11px] font-mono text-textMuted">
            <span>Floc Settling Rate: ~{treatmentResults.flocSettlingVelocityCmMin} cm/min</span>
            <span className="text-biotech">Bio-sludge: {treatmentResults.sludgeVolumeEstimateL} L</span>
          </div>
        </div>
      </div>

      {/* Cost Breakdown & Circular Value Chain */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: OPEX Distribution Pie Chart */}
        <div className="lg:col-span-5 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-[10px] font-mono uppercase text-amber-neon tracking-wider">
                Operating Cost Model
              </span>
              <h3 className="text-base font-bold text-textPrimary">
                Batch OPEX Distribution ({formatINR(economicOutputs.totalOperatingCostInr)})
              </h3>
            </div>
            <button
              onClick={() => onNavigateToPage('cost-intelligence')}
              className="flex items-center gap-1 text-xs font-mono text-amber-neon hover:underline"
            >
              Economics <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-52 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={opexData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {opexData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [formatINR(val), 'Cost']}
                  contentStyle={{
                    backgroundColor: '#0B1424',
                    borderColor: '#1E324A',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-textSecondary pt-2 border-t border-borderDark/60">
            <div>Unit Cost: <strong className="text-textPrimary">{formatINR(economicOutputs.productionCostPerKgInr, true)}/kg CHI</strong></div>
            <div>PAC Benchmark: <strong className="text-textPrimary">₹45/kg (90 mg/L)</strong></div>
          </div>
        </div>

        {/* Right: Circular Residuals Summary Card */}
        <div className="lg:col-span-7 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[10px] font-mono uppercase text-biotech tracking-wider">
                  Zero-Waste Biorefinery
                </span>
                <h3 className="text-base font-bold text-textPrimary">
                  Segregated Residual Stream Management
                </h3>
              </div>
              <button
                onClick={() => onNavigateToPage('sustainability')}
                className="flex items-center gap-1 text-xs font-mono text-biotech hover:underline"
              >
                Circularity <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-textSecondary mb-4">
              All byproduct streams are segregated at source to prevent unvalidated cross-contamination.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-2 font-mono text-xs">
            <div className="p-3 rounded-xl bg-midnight border border-borderDark">
              <div className="flex items-center justify-between text-amber-neon mb-1 font-bold">
                <span>Protein Liquor</span>
                <span>~2,100 L</span>
              </div>
              <p className="text-[11px] text-textMuted">
                Alkaline digestate with 18% dry crude protein. Targeted for animal aquaculture feed / bio-stimulant research.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-midnight border border-borderDark">
              <div className="flex items-center justify-between text-cyan-glow mb-1 font-bold">
                <span>Mineral CaCl₂ Brine</span>
                <span>~1,450 L</span>
              </div>
              <p className="text-[11px] text-textMuted">
                Acidic mineral liquor rich in dissolved calcium chloride and phosphate. Segregated for neutralization.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-midnight border border-borderDark">
              <div className="flex items-center justify-between text-biotech mb-1 font-bold">
                <span>Rinse Waters</span>
                <span>65% Recycled</span>
              </div>
              <p className="text-[11px] text-textMuted">
                Counter-current neutral washing system reduces fresh municipal water intake.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-midnight border border-borderDark">
              <div className="flex items-center justify-between text-emerald-neon mb-1 font-bold">
                <span>Textile Bio-Sludge</span>
                <span>28.5 kg Dry</span>
              </div>
              <p className="text-[11px] text-textMuted">
                Non-toxic organic dye complex. Readily dewaterable without corrosive aluminium salt hazards.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-borderDark/60 flex items-center justify-between text-[11px] font-mono text-textMuted">
            <span>Overall Circularity Score: ~87.4%</span>
            <span className="text-emerald-neon font-bold">BioValor’26 Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};
