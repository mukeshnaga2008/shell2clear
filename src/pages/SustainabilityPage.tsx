import React from 'react';
import { MaterialBalanceOutputs, SustainabilityMetrics } from '../types';
import { DEFAULT_SUSTAINABILITY } from '../data/illustrativeData';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { KpiCard } from '../components/common/KpiCard';
import { CircularProcessRing } from '../components/visuals/CircularProcessRing';
import { formatNumber } from '../lib/calculations';
import {
  Leaf,
  Recycle,
  Droplets,
  Zap,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';

interface SustainabilityPageProps {
  materialOutputs: MaterialBalanceOutputs;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({
  materialOutputs,
}) => {
  const metrics: SustainabilityMetrics = DEFAULT_SUSTAINABILITY;

  return (
    <div className="space-y-6 pb-12">
      <IllustrativeBanner customMessage="Residual stream accounting enforces segregation of acidic (HCl) and caustic (NaOH) liquors at the source. Environmental claims, carbon offsets, or commercial recyclability are not claimed without certified pilot life-cycle assessment (LCA) baselines." />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-neon">
              CLOSED-LOOP BIOREFINERY
            </span>
            <span className="text-xs font-mono text-textMuted">• Life-Cycle Stream Auditing</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Sustainability & Residual Stream Management
          </h2>
        </div>
      </div>

      {/* 4 Circular KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Shell Waste Diverted"
          value="1,000"
          unit="kg"
          badge="assumption"
          tooltip="Seafood processing waste redirected from coastal landfills."
          status="optimal"
        />

        <KpiCard
          label="Recovered Dry Bio-Matter"
          value={formatNumber(materialOutputs.dryShellMassKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Crude dry carapace matter after mechanical dewatering & thermal drying."
          status="optimal"
        />

        <KpiCard
          label="Rinse Water Recycled"
          value={formatNumber(metrics.rinseWaterRecycledPercent, 0)}
          unit="%"
          badge="simulated"
          tooltip="Closed-circuit counter-current wash water recycling within Zone B/C."
          status="optimal"
        />

        <KpiCard
          label="Carbon Offset Validation"
          value="Not calculated"
          badge="unvalidated"
          tooltip="Requires certified cradle-to-gate Life Cycle Assessment (LCA) data."
          status="neutral"
        />
      </div>

      {/* Circular Value Chain Ring */}
      <CircularProcessRing currentStageId={10} />

      {/* Segregated Residual Management Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Segregated Waste Streams */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-4">
          <div className="border-b border-borderDark pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
              Segregated Residual Stream Registry
            </h3>
            <p className="text-xs text-textSecondary">
              Hazard mitigation through source-segregated storage and dedicated recovery pathways.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* Stream 1: Protein Liquor */}
            <div className="p-3.5 rounded-xl bg-midnight border border-amber-500/30 space-y-1">
              <div className="flex items-center justify-between text-amber-neon font-bold">
                <span>1. Soluble Proteinaceous Liquor (NaOH Digest)</span>
                <span>~2,100 L</span>
              </div>
              <p className="text-textSecondary text-[11px] leading-relaxed">
                Hydrolyzed peptides, astaxanthin carotenoids, and amino acids. Subject to vacuum concentration; assessed exclusively for non-food aquaculture feeds.
              </p>
              <div className="text-[10px] text-textMuted pt-1">
                Containment: Heated 316L Stainless Steel CSTR (TK-601)
              </div>
            </div>

            {/* Stream 2: Acidic Demineralization Liquor */}
            <div className="p-3.5 rounded-xl bg-midnight border border-cyan-glow/30 space-y-1">
              <div className="flex items-center justify-between text-cyan-glow font-bold">
                <span>2. Spent Acid & Mineral Brine (HCl Extract)</span>
                <span>~1,450 L</span>
              </div>
              <p className="text-textSecondary text-[11px] leading-relaxed">
                Aqueous CaCl2, calcium phosphate, and dissolved salts. Segregated in acid-resistant tanks for stoichiometric mutual neutralization with caustic rinses.
              </p>
              <div className="text-[10px] text-textMuted pt-1">
                Containment: Dual-compartment Vinylester Basin (RES-602)
              </div>
            </div>

            {/* Stream 3: Textile Sludge Cake */}
            <div className="p-3.5 rounded-xl bg-midnight border border-emerald-neon/30 space-y-1">
              <div className="flex items-center justify-between text-emerald-neon font-bold">
                <span>3. Flocculated Textile Bio-Sludge</span>
                <span>~28.5 kg dry</span>
              </div>
              <p className="text-textSecondary text-[11px] leading-relaxed">
                Non-toxic organo-dye floc aggregates dewatered by multi-disc screw press. Free from hazardous aluminium hydroxide precipitates.
              </p>
              <div className="text-[10px] text-textMuted pt-1">
                Containment: Dewatered filter cake hopper (RES-603)
              </div>
            </div>
          </div>
        </div>

        {/* Right: Scientific Principles & Mass Balances */}
        <div className="lg:col-span-6 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <div className="border-b border-borderDark pb-3 mb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                Ecological Integrity & Scientific Boundaries
              </h3>
              <p className="text-xs text-textSecondary">
                Adhering to strict BioValor’26 scientific rigor guidelines.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                <span className="text-cyan-glow font-bold block mb-1">
                  Chemical Mutual Neutralization Principle:
                </span>
                <p className="text-textSecondary text-[11px] leading-relaxed font-sans">
                  The acidic HCl stream from demineralization and the alkaline NaOH stream from deproteinization are paired for automated stoichiometric neutralization, producing harmless saline brine (NaCl + CaCl2) and dramatically curtailing fresh caustic/acid neutralization purchasing.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                <span className="text-amber-neon font-bold block mb-1">
                  Sludge Dewatering Superiority:
                </span>
                <p className="text-textSecondary text-[11px] leading-relaxed font-sans">
                  Conventional alum generates 60–80 L of hazardous gelatinous aluminium hydroxide sludge per m³ that resists mechanical dewatering. Chitosan forms dense, fibrous flocs yielding ~15 L/m³ sludge that dewaters rapidly to &gt;35% dry solids.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                <span className="text-biotech font-bold block mb-1">
                  Zero Non-Biodegradable Leaching:
                </span>
                <p className="text-textSecondary text-[11px] leading-relaxed font-sans">
                  Treated effluent retains no neurotoxic residual aluminium ions or corrosive ferric residues, preserving municipal sewer piping and biological downstream aeration integrity.
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-midnight/90 border border-borderDark text-[11px] font-mono text-textMuted flex items-center justify-between">
            <span>BioValor’26 Circular Integrity Standard</span>
            <span className="text-emerald-neon font-bold">Grade A Adherence</span>
          </div>
        </div>
      </div>
    </div>
  );
};
