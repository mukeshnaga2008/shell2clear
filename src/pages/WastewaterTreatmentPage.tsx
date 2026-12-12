import React, { useState, useMemo } from 'react';
import { WastewaterTreatmentInputs, WastewaterTreatmentResults } from '../types';
import { evaluateWastewaterTreatment } from '../lib/treatmentMetrics';
import { KpiCard } from '../components/common/KpiCard';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { ScientificBadge } from '../components/common/ScientificBadge';
import { formatNumber } from '../lib/calculations';
import {
  Droplets,
  Layers,
  Sparkles,
  Sliders,
  CheckCircle,
  AlertTriangle,
  Beaker,
  TrendingDown,
  Info,
  ShieldAlert,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

interface WastewaterTreatmentPageProps {
  inputs: WastewaterTreatmentInputs;
  onUpdateInputs: (updated: Partial<WastewaterTreatmentInputs>) => void;
}

export const WastewaterTreatmentPage: React.FC<WastewaterTreatmentPageProps> = ({
  inputs,
  onUpdateInputs,
}) => {
  const [activeMode, setActiveMode] = useState<'illustrative' | 'experimental'>('illustrative');

  // Compute live results based on selected mode
  const results: WastewaterTreatmentResults = useMemo(() => {
    return evaluateWastewaterTreatment(inputs, activeMode);
  }, [inputs, activeMode]);

  // Dosage-response curve dataset (simulating jar tests from 5 to 60 mg/L)
  const dosageCurveData = useMemo(() => {
    const curvePoints = [];
    for (let dose = 5; dose <= 60; dose += 5) {
      const simInputs = { ...inputs, chitosanDosageMgL: dose };
      const res = evaluateWastewaterTreatment(simInputs, 'illustrative');
      curvePoints.push({
        dosage: dose,
        turbidityRemoval: res.turbidityReductionPercent,
        colourRemoval: res.colourReductionPercent,
        finalTurbidity: res.finalTurbidityNtu,
      });
    }
    return curvePoints;
  }, [inputs]);

  return (
    <div className="space-y-6 pb-12">
      {/* Disclaimer Banner */}
      <IllustrativeBanner customMessage="Wastewater treatment evaluations model polycationic destabilization and polymer bridging of anionic reactive dyestuffs. Clarification and turbidity reduction alone do not constitute discharge compliance; COD, heavy metals, and toxicity require accredited lab tests." />

      {/* Top Header & Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              JAR TEST & CLARIFIER CORE
            </span>
            <span className="text-xs font-mono text-textMuted">• Dual Mode Evaluation</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Textile Wastewater Treatment Intelligence
          </h2>
        </div>

        {/* Mode Switcher Pill */}
        <div className="flex items-center bg-midnight p-1 rounded-xl border border-borderDark font-mono text-xs">
          <button
            onClick={() => setActiveMode('illustrative')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeMode === 'illustrative'
                ? 'bg-cyan-glow text-obsidian font-bold shadow-md'
                : 'text-textSecondary hover:text-white'
            }`}
          >
            MODE A — SIMULATION MODEL
          </button>
          <button
            onClick={() => setActiveMode('experimental')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeMode === 'experimental'
                ? 'bg-emerald-neon text-obsidian font-bold shadow-md'
                : 'text-textSecondary hover:text-white'
            }`}
          >
            MODE B — EXPERIMENTAL DATA
          </button>
        </div>
      </div>

      {/* 4 Primary Clarification KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Turbidity Removal"
          value={formatNumber(results.turbidityReductionPercent, 1)}
          unit="%"
          badge={activeMode === 'illustrative' ? 'simulated' : 'measured'}
          tooltip="((Initial Turbidity − Final Turbidity) / Initial Turbidity) × 100"
          subtext={`Final: ${results.finalTurbidityNtu} NTU (from ${inputs.initialTurbidityNtu})`}
          status={results.turbidityReductionPercent >= 85 ? 'optimal' : 'normal'}
        />

        <KpiCard
          label="Colour Removal"
          value={formatNumber(results.colourReductionPercent, 1)}
          unit="%"
          badge={activeMode === 'illustrative' ? 'simulated' : 'measured'}
          tooltip="((Initial Hazen − Final Hazen) / Initial Hazen) × 100"
          subtext={`Final: ${results.finalColourHazen} Hazen (from ${inputs.initialColourHazen})`}
          status={results.colourReductionPercent >= 80 ? 'optimal' : 'normal'}
        />

        <KpiCard
          label="Active Chitosan Required"
          value={formatNumber(results.chitosanRequiredKg, 2)}
          unit="kg"
          badge="simulated"
          tooltip="Volume (m³) × Dosage (mg/L) / 1000"
          subtext={`Batch volume: ${inputs.wastewaterVolumeM3} m³`}
          status="optimal"
        />

        <KpiCard
          label="Settling Performance Grade"
          value={results.performanceGrade}
          badge={activeMode === 'illustrative' ? 'simulated' : 'verified'}
          tooltip="Based on floc settling velocity and absence of overdosing charge reversal."
          subtext={`Settling velocity: ~${results.flocSettlingVelocityCmMin} cm/min`}
          status={results.performanceGrade === 'Optimal' ? 'optimal' : 'normal'}
        />
      </div>

      {/* Inputs vs Before/After Beaker Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Treatment Control Sliders & Setup */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-4">
          <div className="border-b border-borderDark pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                Operating Parameters & Chemistry
              </h3>
              <p className="text-xs text-textSecondary">
                Effluent characteristics and jar test coagulant setpoints.
              </p>
            </div>
            <ScientificBadge type={activeMode === 'illustrative' ? 'simulated' : 'measured'} size="sm" />
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* Volume */}
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Batch Wastewater Volume (m³):</span>
              <input
                type="number"
                min="1"
                max="500"
                value={inputs.wastewaterVolumeM3}
                onChange={(e) => onUpdateInputs({ wastewaterVolumeM3: Number(e.target.value) })}
                className="w-24 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
              />
            </div>

            {/* Dosage Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">Chitosan Dosage (mg/L):</span>
                <span className="text-cyan-glow font-bold">{inputs.chitosanDosageMgL} mg/L</span>
              </div>
              <input
                type="range"
                min="5"
                max="70"
                step="1"
                value={inputs.chitosanDosageMgL}
                onChange={(e) => onUpdateInputs({ chitosanDosageMgL: Number(e.target.value) })}
                className="w-full accent-cyan-glow cursor-pointer"
              />
            </div>

            {/* Initial Turbidity */}
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Initial Raw Turbidity (NTU):</span>
              <input
                type="number"
                min="10"
                max="2000"
                value={inputs.initialTurbidityNtu}
                onChange={(e) => onUpdateInputs({ initialTurbidityNtu: Number(e.target.value) })}
                className="w-24 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
              />
            </div>

            {/* Initial Colour */}
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Initial Colour (Pt-Co / Hazen):</span>
              <input
                type="number"
                min="20"
                max="4000"
                value={inputs.initialColourHazen}
                onChange={(e) => onUpdateInputs({ initialColourHazen: Number(e.target.value) })}
                className="w-24 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
              />
            </div>

            {/* Initial pH */}
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Initial pH (Alkaline dye effluent):</span>
              <input
                type="number"
                step="0.1"
                min="3"
                max="12"
                value={inputs.initialPh}
                onChange={(e) => onUpdateInputs({ initialPh: Number(e.target.value) })}
                className="w-24 bg-midnight border border-borderDark rounded-lg px-2 py-1 text-right text-textPrimary font-bold focus:border-cyan-glow outline-none"
              />
            </div>

            {/* Mixing kinetics */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-borderDark/60">
              <div className="p-2 rounded bg-midnight border border-borderDark text-[10px]">
                <span className="text-textMuted block">Rapid Mix</span>
                <span className="text-textPrimary font-bold">{inputs.rapidMixDurationMin}m @ {inputs.rapidMixSpeedRpm} RPM</span>
              </div>
              <div className="p-2 rounded bg-midnight border border-borderDark text-[10px]">
                <span className="text-textMuted block">Floc Mix</span>
                <span className="text-textPrimary font-bold">{inputs.flocculationDurationMin}m @ {inputs.flocculationSpeedRpm} RPM</span>
              </div>
              <div className="p-2 rounded bg-midnight border border-borderDark text-[10px]">
                <span className="text-textMuted block">Settling</span>
                <span className="text-textPrimary font-bold">{inputs.settlingDurationMin} mins</span>
              </div>
            </div>

            {/* Mode B Optional Measurements Entry */}
            {activeMode === 'experimental' && (
              <div className="p-3 rounded-xl bg-midnight border border-emerald-500/30 space-y-2 mt-2">
                <span className="text-emerald-neon font-bold text-xs block">
                  Mode B — Record Measured Final Values:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="text-[10px] text-textMuted block">Final NTU</span>
                    <input
                      type="number"
                      placeholder="e.g. 24"
                      value={inputs.measuredFinalTurbidityNtu ?? ''}
                      onChange={(e) => onUpdateInputs({ measuredFinalTurbidityNtu: parseFloat(e.target.value) })}
                      className="w-full bg-elevated border border-borderDark rounded px-2 py-1 text-textPrimary"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted block">Final Hazen</span>
                    <input
                      type="number"
                      placeholder="e.g. 60"
                      value={inputs.measuredFinalColourHazen ?? ''}
                      onChange={(e) => onUpdateInputs({ measuredFinalColourHazen: parseFloat(e.target.value) })}
                      className="w-full bg-elevated border border-borderDark rounded px-2 py-1 text-textPrimary"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-textMuted block">Final pH</span>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 7.4"
                      value={inputs.measuredFinalPh ?? ''}
                      onChange={(e) => onUpdateInputs({ measuredFinalPh: parseFloat(e.target.value) })}
                      className="w-full bg-elevated border border-borderDark rounded px-2 py-1 text-textPrimary"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Visual Jar Test Simulated Beaker Comparison */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-borderDark pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-glow tracking-wider">
                  Optical Clarification Simulation
                </span>
                <h3 className="text-base font-bold text-textPrimary">
                  Before vs After Jar Test Visualizer
                </h3>
              </div>
              <span className="text-xs font-mono text-textMuted">1 L Standard Jar</span>
            </div>

            {/* Beaker Graphics */}
            <div className="grid grid-cols-2 gap-6 my-4">
              {/* Beaker 1: Raw Untreated Effluent */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-mono font-bold text-critical uppercase mb-2">
                  Raw Untreated Dye Effluent
                </span>
                {/* Stylized Beaker */}
                <div className="w-32 h-44 rounded-b-2xl border-2 border-slate-600 bg-gradient-to-b from-[#2A0E3A] via-[#3B154D] to-[#1A0A26] relative overflow-hidden shadow-inner flex flex-col justify-between p-2">
                  {/* Graduation marks */}
                  <div className="space-y-2 opacity-40">
                    <div className="w-6 h-0.5 bg-white" />
                    <div className="w-4 h-0.5 bg-white" />
                    <div className="w-6 h-0.5 bg-white" />
                    <div className="w-4 h-0.5 bg-white" />
                  </div>
                  <div className="text-center font-mono text-[10px] text-critical/90 bg-black/60 px-1 py-0.5 rounded">
                    Dense Colloidal Dye
                  </div>
                </div>
                <div className="mt-2 text-center font-mono text-xs text-textSecondary">
                  <div>{inputs.initialTurbidityNtu} NTU</div>
                  <div>{inputs.initialColourHazen} Hazen • pH {inputs.initialPh}</div>
                </div>
              </div>

              {/* Beaker 2: Bio-Flocculated & Clarified Supernatant */}
              <div className="flex flex-col items-center">
                <span className="text-xs font-mono font-bold text-emerald-neon uppercase mb-2">
                  Chitosan Clarified Supernatant
                </span>
                {/* Stylized Beaker */}
                <div className="w-32 h-44 rounded-b-2xl border-2 border-slate-600 bg-gradient-to-b from-[#0F2936] via-[#0C3236] to-[#0A1F26] relative overflow-hidden shadow-inner flex flex-col justify-between p-2">
                  {/* Clarified upper layer */}
                  <div className="space-y-2 opacity-40">
                    <div className="w-6 h-0.5 bg-white" />
                    <div className="w-4 h-0.5 bg-white" />
                    <div className="w-6 h-0.5 bg-white" />
                    <div className="w-4 h-0.5 bg-white" />
                  </div>

                  {/* Settled Sludge Layer at bottom */}
                  <div className="h-7 w-full bg-[#3B1E12] rounded-b-xl border-t border-amber-600/40 text-[9px] font-mono text-amber-neon flex items-center justify-center">
                    Settled Sludge
                  </div>
                </div>
                <div className="mt-2 text-center font-mono text-xs text-textSecondary">
                  <div className="text-emerald-neon font-bold">{results.finalTurbidityNtu} NTU</div>
                  <div>{results.finalColourHazen} Hazen • pH {results.finalPh}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-midnight border border-borderDark flex items-center justify-between font-mono text-xs">
            <span className="text-textSecondary">pH Neutralization Effect:</span>
            <span className="text-textPrimary font-bold">
              Alkaline buffered from {inputs.initialPh} down to {results.finalPh}
            </span>
          </div>
        </div>
      </div>

      {/* Dosage-Response Curve Chart */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-borderDark">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
              Chitosan Coagulation Kinetics & Optimum Dosage Curve
            </h3>
            <p className="text-xs text-textSecondary">
              Demonstrates peak charge-neutralization sweet spot (~25-30 mg/L) and restabilization tendency if overdosed.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-glow">Jar Test Simulation</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dosageCurveData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E324A" />
              <XAxis dataKey="dosage" stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} unit=" mg/L" />
              <YAxis stroke="#52667A" tick={{ fill: '#8DA3B8', fontSize: 11 }} unit="%" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0B1424',
                  borderColor: '#1E324A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
              <Line
                type="monotone"
                dataKey="turbidityRemoval"
                name="Turbidity Removal (%)"
                stroke="#65FF9A"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#65FF9A' }}
              />
              <Line
                type="monotone"
                dataKey="colourRemoval"
                name="Colour Decolorization (%)"
                stroke="#32E6FF"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#32E6FF' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
