import React from 'react';
import { OperatingCostsInputs, EconomicOutputs, MaterialBalanceOutputs } from '../types';
import { calculateEconomics, formatINR, formatNumber } from '../lib/calculations';
import { KpiCard } from '../components/common/KpiCard';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { COAGULANT_BENCHMARKS } from '../data/illustrativeData';
import {
  Coins,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Scale,
  Sparkles,
  PieChart as PieIcon,
  Layers,
  ArrowRight,
  Info,
  CheckCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from 'recharts';

interface CostIntelligencePageProps {
  inputs: OperatingCostsInputs;
  economicOutputs: EconomicOutputs;
  materialOutputs: MaterialBalanceOutputs;
  onUpdateInputs: (updated: Partial<OperatingCostsInputs>) => void;
}

export const CostIntelligencePage: React.FC<CostIntelligencePageProps> = ({
  inputs,
  economicOutputs,
  materialOutputs,
  onUpdateInputs,
}) => {
  const opexCategories = [
    { key: 'shellCollectionAndTransportInr', label: '1. Shell Collection & Transport', value: inputs.shellCollectionAndTransportInr, color: '#FFBF69' },
    { key: 'chemicalsAndConsumablesInr', label: '2. Reagents (NaOH, HCl, Wash Water)', value: inputs.chemicalsAndConsumablesInr, color: '#00D6B0' },
    { key: 'waterAndEnergyInr', label: '3. Process Energy & Thermal Drying', value: inputs.waterAndEnergyInr, color: '#32E6FF' },
    { key: 'labourAndMaintenanceInr', label: '4. Skilled Labour & Maintenance', value: inputs.labourAndMaintenanceInr, color: '#65FF9A' },
    { key: 'otherOperatingCostsInr', label: '5. Quality Assurance & Overhead', value: inputs.otherOperatingCostsInr, color: '#A78BFA' },
  ];

  // Coagulant unit cost comparison per m3 treated
  const comparisonData = [
    {
      name: 'Shell2Clear Chitosan',
      dosage: '25 mg/L',
      unitCost: economicOutputs.chitosanChemicalCostPerM3TreatedInr,
      fill: '#00D6B0',
    },
    {
      name: inputs.commercialCoagulantName,
      dosage: `${inputs.commercialCoagulantDosageMgL} mg/L`,
      unitCost: economicOutputs.commercialCoagulantCostPerM3TreatedInr,
      fill: '#64748B',
    },
    {
      name: 'Alum (Aluminium Sulphate)',
      dosage: '160 mg/L',
      unitCost: Number(((160 * 28) / 1000).toFixed(2)),
      fill: '#94A3B8',
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      <IllustrativeBanner customMessage="Cost calculations reflect preliminary economic models based on local feedstock logistics and bulk technical-grade reagent pricing. All market benchmarks are editable for local sensitivity analysis." />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              CIRCULAR BIO-ECONOMICS
            </span>
            <span className="text-xs font-mono text-textMuted">• Indian Rupee (₹) Base Model</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Production & Treatment Cost Intelligence
          </h2>
        </div>
      </div>

      {/* 4 Primary Economic Output KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Batch OPEX"
          value={formatINR(economicOutputs.totalOperatingCostInr)}
          badge="simulated"
          tooltip="Sum of all 5 operating cost categories for the batch."
          subtext="1,000 kg shell processing run"
          status="normal"
        />

        <KpiCard
          label="Chitosan Production Cost"
          value={formatINR(economicOutputs.productionCostPerKgInr, true)}
          unit="/kg"
          badge="simulated"
          tooltip="Total OPEX / Net Chitosan Output (124.95 kg)"
          subtext={`Yield basis: ${materialOutputs.estimatedChitosanOutputKg} kg`}
          status="optimal"
        />

        <KpiCard
          label="Chitosan Cost per m³ Treated"
          value={formatINR(economicOutputs.chitosanChemicalCostPerM3TreatedInr, true)}
          unit="/m³"
          badge="simulated"
          tooltip="Dosage (25 mg/L) × Chitosan Price (₹750/kg) / 1000"
          subtext="At representative market pricing"
          status="optimal"
        />

        <KpiCard
          label="Commercial PAC Cost per m³"
          value={formatINR(economicOutputs.commercialCoagulantCostPerM3TreatedInr, true)}
          unit="/m³"
          badge="assumption"
          tooltip="Dosage (90 mg/L) × PAC Price (₹45/kg) / 1000"
          subtext="Commercial chemical baseline"
          status="normal"
        />
      </div>

      {/* Middle Grid: OPEX Editor vs Breakdown Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Editable OPEX Inputs */}
        <div className="lg:col-span-7 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-4">
          <div className="border-b border-borderDark pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
              Operating Expense Parameters (OPEX)
            </h3>
            <p className="text-xs text-textSecondary">
              Edit cost line-items to recalculate unit economics in real time.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {opexCategories.map((item) => (
              <div key={item.key} className="flex items-center justify-between p-2.5 rounded-xl bg-midnight border border-borderDark/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-textSecondary">{item.label}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-textMuted">₹</span>
                  <input
                    type="number"
                    step="100"
                    min="0"
                    value={item.value}
                    onChange={(e) => onUpdateInputs({ [item.key]: Number(e.target.value) })}
                    className="w-28 bg-elevated border border-borderDark rounded-lg px-2.5 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Additional Coagulant Benchmark Pricing */}
          <div className="pt-3 border-t border-borderDark/60 space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold text-textPrimary uppercase">
              Coagulant Comparison Baseline Inputs:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <span className="text-[10px] text-textMuted uppercase block">Commercial Agent Name</span>
                <input
                  type="text"
                  value={inputs.commercialCoagulantName}
                  onChange={(e) => onUpdateInputs({ commercialCoagulantName: e.target.value })}
                  className="w-full bg-elevated border border-borderDark rounded px-2 py-1 text-textPrimary mt-1"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-midnight border border-borderDark">
                <span className="text-[10px] text-textMuted uppercase block">Commercial Coagulant Price (₹/kg)</span>
                <input
                  type="number"
                  value={inputs.commercialCoagulantPricePerKgInr}
                  onChange={(e) => onUpdateInputs({ commercialCoagulantPricePerKgInr: Number(e.target.value) })}
                  className="w-full bg-elevated border border-borderDark rounded px-2 py-1 text-textPrimary mt-1 font-bold text-right"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: OPEX Pie Chart */}
        <div className="lg:col-span-5 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="border-b border-borderDark pb-3 mb-2">
              <span className="text-[10px] font-mono uppercase text-amber-neon tracking-wider">
                Cost Structure
              </span>
              <h3 className="text-base font-bold text-textPrimary">
                Batch OPEX Distribution
              </h3>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={opexCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {opexCategories.map((entry, index) => (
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
          </div>

          <div className="p-3 rounded-xl bg-midnight border border-borderDark text-xs font-mono">
            <div className="flex items-center justify-between text-textSecondary">
              <span>Net Batch Expenditure:</span>
              <span className="text-cyan-glow font-bold">{formatINR(economicOutputs.totalOperatingCostInr)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Coagulant Unit Chemical Cost Comparison Chart */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-borderDark">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
              Chemical Cost per m³ Wastewater Treated (₹/m³)
            </h3>
            <p className="text-xs text-textSecondary">
              Comparing bio-coagulant vs conventional inorganic salts (Dosage × Price / 1000).
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-neon font-bold">Bio-Competitive</span>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} layout="vertical" margin={{ top: 10, right: 30, left: 80, bottom: 0 }}>
              <XAxis type="number" stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} unit=" ₹/m³" />
              <YAxis type="category" dataKey="name" stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} />
              <Tooltip
                formatter={(val: number) => [`₹${val}/m³`, 'Cost per m³']}
                contentStyle={{
                  backgroundColor: '#0B1424',
                  borderColor: '#1E324A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                }}
              />
              <Bar dataKey="unitCost" radius={[0, 6, 6, 0]}>
                {comparisonData.map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
