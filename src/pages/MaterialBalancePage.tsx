import React from 'react';
import { MaterialBalanceInputs, MaterialBalanceOutputs } from '../types';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { KpiCard } from '../components/common/KpiCard';
import { downloadCSV, formatNumber } from '../lib/calculations';
import {
  Scale,
  Download,
  AlertCircle,
  HelpCircle,
  CheckCircle,
  Sparkles,
  Layers,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';

interface MaterialBalancePageProps {
  inputs: MaterialBalanceInputs;
  outputs: MaterialBalanceOutputs;
  onUpdateInputs: (updated: Partial<MaterialBalanceInputs>) => void;
}

export const MaterialBalancePage: React.FC<MaterialBalancePageProps> = ({
  inputs,
  outputs,
  onUpdateInputs,
}) => {
  const handleExportCSV = () => {
    const csvContent = [
      'Shell2Clear Material Balance Intelligence Report',
      'BioValor 26 Circular Bio-Process Simulation',
      '',
      'INPUT PARAMETERS,VALUE,UNIT',
      `Wet Shell Feed Mass,${inputs.wetShellMassKg},kg`,
      `Moisture Content,${inputs.moisturePercent},%`,
      `Chitin Fraction (Dry Basis),${inputs.chitinFractionPercent},%`,
      `Chitin Recovery Efficiency,${inputs.chitinRecoveryEfficiencyPercent},%`,
      `Chitosan Mass Yield,${inputs.chitosanMassYieldPercent},%`,
      '',
      'OUTPUT STOICHIOMETRIC BALANCES,VALUE,UNIT',
      `Dry Shell Mass,${outputs.dryShellMassKg},kg`,
      `Estimated Initial Chitin,${outputs.estimatedInitialChitinKg},kg`,
      `Recovered Chitin,${outputs.recoveredChitinKg},kg`,
      `Estimated Chitosan Output,${outputs.estimatedChitosanOutputKg},kg`,
      `Moisture Purged,${outputs.moistureRemovedKg},kg`,
      `Protein and Mineral Residuals,${outputs.mineralAndProteinLossKg},kg`,
      `Acetyl Mass Cleaved,${outputs.acetylGroupLossKg},kg`,
      `Overall Conversion Efficiency,${outputs.overallBiomassConversionEfficiencyPercent},%`,
    ].join('\n');

    downloadCSV('Shell2Clear_Material_Balance.csv', csvContent);
  };

  const chartData = [
    { name: 'Wet Shells', mass: inputs.wetShellMassKg, fill: '#FFBF69' },
    { name: 'Dry Shells', mass: outputs.dryShellMassKg, fill: '#FFA534' },
    { name: 'Initial Chitin', mass: outputs.estimatedInitialChitinKg, fill: '#00D6B0' },
    { name: 'Recovered Chitin', mass: outputs.recoveredChitinKg, fill: '#00B092' },
    { name: 'Pure Chitosan', mass: outputs.estimatedChitosanOutputKg, fill: '#32E6FF' },
  ];

  return (
    <div className="space-y-6 pb-12">
      <IllustrativeBanner customMessage="Material balance figures represent theoretical stoichiometric mass conservation planning assumptions. Local batch moisture, species variation (Penaeus monodon vs Portunus pelagicus), and reagent purity will vary actual recovery." />

      {/* Top Header with CSV Export */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              DETERMINISTIC STOICHIOMETRY
            </span>
            <span className="text-xs font-mono text-textMuted">• Live Dynamic Solver</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Material Balance Intelligence
          </h2>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-biotech/15 hover:bg-biotech/25 border border-biotech/40 text-xs font-mono font-bold text-biotech-light transition-all shadow-md"
        >
          <Download className="w-4 h-4" />
          <span>Export Material Balance CSV</span>
        </button>
      </div>

      {/* 4 Primary Output Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Dry Shell Mass"
          value={formatNumber(outputs.dryShellMassKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Wet Shell Mass × (1 - Moisture Fraction)"
          subtext={`Moisture removed: ${outputs.moistureRemovedKg} kg`}
          status="normal"
        />

        <KpiCard
          label="Estimated Initial Chitin"
          value={formatNumber(outputs.estimatedInitialChitinKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Dry Shell Mass × Chitin Fraction"
          subtext="Theoretical natural chitin content"
          status="normal"
        />

        <KpiCard
          label="Recovered Pure Chitin"
          value={formatNumber(outputs.recoveredChitinKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Initial Chitin × Recovery Efficiency (60%)"
          subtext={`Loss to minerals/protein: ${outputs.mineralAndProteinLossKg} kg`}
          status="optimal"
        />

        <KpiCard
          label="Estimated Chitosan Output"
          value={formatNumber(outputs.estimatedChitosanOutputKg, 2)}
          unit="kg"
          badge="simulated"
          tooltip="Recovered Chitin × Chitosan Mass Yield (85%)"
          subtext={`Overall Conversion: ${outputs.overallBiomassConversionEfficiencyPercent}%`}
          status="optimal"
          trend="Target Met"
          trendPositive={true}
        />
      </div>

      {/* Main Grid: Editable Sliders vs Equations and Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input Variables with Live Sliders & Precision Number Inputs */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-5">
          <div className="border-b border-borderDark pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
              Feedstock & Extraction Parameters
            </h3>
            <p className="text-xs text-textSecondary">
              Adjust planning assumptions to observe instant mathematical recalculations.
            </p>
          </div>

          {/* Input 1: Wet Shell Feed Mass */}
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="text-textSecondary flex items-center gap-1.5">
                <span>1. Wet Shell Feedstock Mass</span>
                <span className="text-textMuted text-[10px]">(Raw intake)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="10"
                  max="50000"
                  value={inputs.wetShellMassKg}
                  onChange={(e) => onUpdateInputs({ wetShellMassKg: Number(e.target.value) })}
                  className="w-24 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                />
                <span className="text-textMuted">kg</span>
              </div>
            </div>
            <input
              type="range"
              min="100"
              max="5000"
              step="50"
              value={inputs.wetShellMassKg}
              onChange={(e) => onUpdateInputs({ wetShellMassKg: Number(e.target.value) })}
              className="w-full accent-cyan-glow cursor-pointer"
            />
          </div>

          {/* Input 2: Moisture Percentage */}
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="text-textSecondary flex items-center gap-1.5">
                <span>2. Shell Moisture Content</span>
                <span className="text-textMuted text-[10px]">(Standard ~30%)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="0"
                  max="90"
                  value={inputs.moisturePercent}
                  onChange={(e) => onUpdateInputs({ moisturePercent: Number(e.target.value) })}
                  className="w-20 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                />
                <span className="text-textMuted">%</span>
              </div>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="1"
              value={inputs.moisturePercent}
              onChange={(e) => onUpdateInputs({ moisturePercent: Number(e.target.value) })}
              className="w-full accent-amber-neon cursor-pointer"
            />
          </div>

          {/* Input 3: Chitin Fraction of Dry Shells */}
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="text-textSecondary flex items-center gap-1.5">
                <span>3. Chitin Fraction of Dry Shell</span>
                <span className="text-textMuted text-[10px]">(Standard ~35%)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="5"
                  max="60"
                  value={inputs.chitinFractionPercent}
                  onChange={(e) => onUpdateInputs({ chitinFractionPercent: Number(e.target.value) })}
                  className="w-20 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                />
                <span className="text-textMuted">%</span>
              </div>
            </div>
            <input
              type="range"
              min="15"
              max="50"
              step="1"
              value={inputs.chitinFractionPercent}
              onChange={(e) => onUpdateInputs({ chitinFractionPercent: Number(e.target.value) })}
              className="w-full accent-biotech cursor-pointer"
            />
          </div>

          {/* Input 4: Chitin Recovery Efficiency */}
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="text-textSecondary flex items-center gap-1.5">
                <span>4. Chitin Recovery Efficiency</span>
                <span className="text-textMuted text-[10px]">(Standard ~60%)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="10"
                  max="100"
                  value={inputs.chitinRecoveryEfficiencyPercent}
                  onChange={(e) => onUpdateInputs({ chitinRecoveryEfficiencyPercent: Number(e.target.value) })}
                  className="w-20 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                />
                <span className="text-textMuted">%</span>
              </div>
            </div>
            <input
              type="range"
              min="30"
              max="90"
              step="1"
              value={inputs.chitinRecoveryEfficiencyPercent}
              onChange={(e) => onUpdateInputs({ chitinRecoveryEfficiencyPercent: Number(e.target.value) })}
              className="w-full accent-emerald-neon cursor-pointer"
            />
          </div>

          {/* Input 5: Chitosan Mass Yield */}
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex items-center justify-between">
              <label className="text-textSecondary flex items-center gap-1.5">
                <span>5. Chitosan Mass Yield from Chitin</span>
                <span className="text-textMuted text-[10px]">(Standard ~85%)</span>
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="20"
                  max="100"
                  value={inputs.chitosanMassYieldPercent}
                  onChange={(e) => onUpdateInputs({ chitosanMassYieldPercent: Number(e.target.value) })}
                  className="w-20 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                />
                <span className="text-textMuted">%</span>
              </div>
            </div>
            <input
              type="range"
              min="50"
              max="95"
              step="1"
              value={inputs.chitosanMassYieldPercent}
              onChange={(e) => onUpdateInputs({ chitosanMassYieldPercent: Number(e.target.value) })}
              className="w-full accent-cyan-glow cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Transparent Mathematical Equations & Bar Chart */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary mb-1">
              Deterministic Scientific Formulations
            </h3>
            <p className="text-xs text-textSecondary mb-4">
              Step-by-step stoichiometric equations driving all computed values.
            </p>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase">Equation 1 — Dry Shell Mass</div>
                <div className="text-textPrimary font-bold mt-0.5">
                  Dry Mass = Wet Mass × (1 − Moisture Fraction)
                </div>
                <div className="text-cyan-glow text-[11px] mt-0.5">
                  = {inputs.wetShellMassKg} kg × (1 − {inputs.moisturePercent / 100}) = <span className="font-bold underline">{outputs.dryShellMassKg} kg</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase">Equation 2 — Estimated Initial Chitin</div>
                <div className="text-textPrimary font-bold mt-0.5">
                  Initial Chitin = Dry Shell Mass × Chitin Fraction
                </div>
                <div className="text-cyan-glow text-[11px] mt-0.5">
                  = {outputs.dryShellMassKg} kg × {inputs.chitinFractionPercent / 100} = <span className="font-bold underline">{outputs.estimatedInitialChitinKg} kg</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase">Equation 3 — Recovered Chitin</div>
                <div className="text-textPrimary font-bold mt-0.5">
                  Recovered Chitin = Initial Chitin × Recovery Efficiency
                </div>
                <div className="text-cyan-glow text-[11px] mt-0.5">
                  = {outputs.estimatedInitialChitinKg} kg × {inputs.chitinRecoveryEfficiencyPercent / 100} = <span className="font-bold underline">{outputs.recoveredChitinKg} kg</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase">Equation 4 — Chitosan Output</div>
                <div className="text-textPrimary font-bold mt-0.5">
                  Chitosan Output = Recovered Chitin × Chitosan Mass Yield
                </div>
                <div className="text-cyan-glow text-[11px] mt-0.5">
                  = {outputs.recoveredChitinKg} kg × {inputs.chitosanMassYieldPercent / 100} = <span className="font-bold underline">{outputs.estimatedChitosanOutputKg} kg</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bar Chart Representation */}
          <div className="h-44 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 10 }} />
                <YAxis stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 10 }} unit=" kg" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0B1424',
                    borderColor: '#1E324A',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                />
                <Bar dataKey="mass" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
