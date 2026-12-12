import React, { useState } from 'react';
import { ChitosanQualityRecord, MaterialBalanceOutputs, EconomicOutputs, ProcessStage } from '../types';
import { SAMPLE_CHITOSAN_BATCHES } from '../data/illustrativeData';
import { KpiCard } from '../components/common/KpiCard';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { Modal } from '../components/common/Modal';
import { ScientificBadge } from '../components/common/ScientificBadge';
import { formatINR, formatNumber } from '../lib/calculations';
import {
  Sparkles,
  Plus,
  CheckCircle,
  Clock,
  FlaskConical,
  FileCheck,
  Tag,
  AlertTriangle,
  Info,
} from 'lucide-react';

interface ChitosanProductionPageProps {
  materialOutputs: MaterialBalanceOutputs;
  economicOutputs: EconomicOutputs;
  currentStage: ProcessStage;
}

export const ChitosanProductionPage: React.FC<ChitosanProductionPageProps> = ({
  materialOutputs,
  economicOutputs,
  currentStage,
}) => {
  const [batches, setBatches] = useState<ChitosanQualityRecord[]>(SAMPLE_CHITOSAN_BATCHES);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State for new QC entry
  const [newBatchId, setNewBatchId] = useState(`BATCH-CHI-${new Date().getFullYear()}-B1`);
  const [newDda, setNewDda] = useState<string>('87.5');
  const [newMoisture, setNewMoisture] = useState<string>('7.0');
  const [newMw, setNewMw] = useState<string>('210');
  const [newAppearance, setNewAppearance] = useState<ChitosanQualityRecord['appearance']>('Fine off-white powder');
  const [newViscosity, setNewViscosity] = useState<string>('320');
  const [newAsh, setNewAsh] = useState<string>('0.45');
  const [newNotes, setNewNotes] = useState<string>('Laboratory FTIR and gravimetric ash validation completed.');

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: ChitosanQualityRecord = {
      id: `chi-custom-${Date.now()}`,
      batchId: newBatchId,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      degreeOfDeacetylationPercent: newDda ? parseFloat(newDda) : undefined,
      moistureContentPercent: newMoisture ? parseFloat(newMoisture) : undefined,
      molecularWeightKDa: newMw ? parseFloat(newMw) : undefined,
      appearance: newAppearance,
      solubilityIn1PercentAceticAcid: true,
      viscosityCP: newViscosity ? parseFloat(newViscosity) : undefined,
      ashContentPercent: newAsh ? parseFloat(newAsh) : undefined,
      status: 'Quality Verified',
      qcNotes: newNotes || 'Empirical measurement entered by user.',
      isSimulated: false, // Measured!
    };

    setBatches([newRecord, ...batches]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <IllustrativeBanner customMessage="Quality attributes (such as Degree of Deacetylation % via FTIR and molecular weight) determine cationic charge density. Batches without recorded laboratory assays are marked as 'Not measured'." />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              BIOPOLYMER SYNTHESIS & QC
            </span>
            <span className="text-xs font-mono text-textMuted">• Degree of Deacetylation Core</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Chitosan Production & Quality Intelligence
          </h2>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-biotech text-obsidian text-xs font-mono font-bold tracking-wider hover:opacity-95 transition-all shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Record Quality Observation</span>
        </button>
      </div>

      {/* Main KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Chitin Feed Quantity"
          value={formatNumber(materialOutputs.recoveredChitinKg, 1)}
          unit="kg"
          badge="simulated"
          tooltip="Recovered pure α-chitin flakes loaded into deacetylation reactor."
          status="normal"
        />

        <KpiCard
          label="Estimated Chitosan Output"
          value={formatNumber(materialOutputs.estimatedChitosanOutputKg, 2)}
          unit="kg"
          badge="simulated"
          tooltip="Stoichiometric yield after hydrolytic cleavage of N-acetyl groups."
          status="optimal"
        />

        <KpiCard
          label="Mass Yield (Chitosan/Chitin)"
          value="85.0"
          unit="%"
          badge="assumption"
          tooltip="Theoretical molar mass difference during transformation from chitin to chitosan."
          status="optimal"
        />

        <KpiCard
          label="Unit Production Cost"
          value={formatINR(economicOutputs.productionCostPerKgInr, true)}
          unit="/kg"
          badge="simulated"
          tooltip="Total batch operating expenses divided by net chitosan yield."
          status="optimal"
        />
      </div>

      {/* Active Batch Summary & Synthesis Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Batch Card */}
        <div className="lg:col-span-4 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-borderDark pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-cyan-glow tracking-wider">
                Current Production Run
              </span>
              <h3 className="text-base font-bold text-textPrimary">Batch BATCH-CHI-2026-A1</h3>
            </div>
            <ScientificBadge type="verified" size="sm" />
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-midnight border border-borderDark">
              <span className="text-textSecondary">Active Stage:</span>
              <span className="text-cyan-glow font-bold">STG {currentStage.id}. {currentStage.name}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-midnight border border-borderDark">
              <span className="text-textSecondary">Caustic Reaction:</span>
              <span className="text-textPrimary font-bold">50% w/w NaOH @ 105°C</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-midnight border border-borderDark">
              <span className="text-textSecondary">Solubility in 1% Acetic Acid:</span>
              <span className="text-emerald-neon font-bold">100% Soluble (Clear Sol)</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-midnight border border-borderDark">
              <span className="text-textSecondary">Target Cationic Charge:</span>
              <span className="text-biotech font-bold">+1.42 meq/g</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-textSecondary">
            <span className="text-cyan-glow font-bold font-mono block mb-1">QC Threshold:</span>
            Degree of Deacetylation (% DDA) must exceed 80% to ensure sufficient surface charge density for anionic dye destabilization.
          </div>
        </div>

        {/* Right: Batch QC Records Table */}
        <div className="lg:col-span-8 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-borderDark pb-3 mb-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                  Analytical QC Batch Release Registry
                </h3>
                <p className="text-xs text-textSecondary">
                  Empirically measured laboratory batches vs scheduled planned production.
                </p>
              </div>
              <span className="text-xs font-mono text-textMuted">{batches.length} Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-borderDark/80 text-textMuted uppercase text-[10px]">
                    <th className="pb-2.5">Batch ID</th>
                    <th className="pb-2.5">Provenance</th>
                    <th className="pb-2.5">DDA (%)</th>
                    <th className="pb-2.5">Moisture</th>
                    <th className="pb-2.5">MW (kDa)</th>
                    <th className="pb-2.5">Ash Content</th>
                    <th className="pb-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderDark/40">
                  {batches.map((batch) => (
                    <tr key={batch.id} className="hover:bg-midnight/60 transition-colors">
                      <td className="py-3 font-bold text-textPrimary">{batch.batchId}</td>
                      <td className="py-3">
                        <ScientificBadge type={batch.isSimulated ? 'simulated' : 'measured'} size="sm" />
                      </td>
                      <td className="py-3">
                        {batch.degreeOfDeacetylationPercent !== undefined ? (
                          <span className="text-cyan-glow font-bold">{batch.degreeOfDeacetylationPercent}%</span>
                        ) : (
                          <span className="text-textMuted italic">Not measured</span>
                        )}
                      </td>
                      <td className="py-3">
                        {batch.moistureContentPercent !== undefined ? (
                          <span>{batch.moistureContentPercent}%</span>
                        ) : (
                          <span className="text-textMuted italic">Not measured</span>
                        )}
                      </td>
                      <td className="py-3">
                        {batch.molecularWeightKDa !== undefined ? (
                          <span>{batch.molecularWeightKDa} kDa</span>
                        ) : (
                          <span className="text-textMuted italic">Not measured</span>
                        )}
                      </td>
                      <td className="py-3">
                        {batch.ashContentPercent !== undefined ? (
                          <span>{batch.ashContentPercent}%</span>
                        ) : (
                          <span className="text-textMuted italic">Not measured</span>
                        )}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            batch.status === 'Quality Verified'
                              ? 'bg-biotech/15 text-biotech-light border border-biotech/30'
                              : 'bg-elevated text-textMuted border border-borderDark'
                          }`}
                        >
                          {batch.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-borderDark/60 text-[11px] font-mono text-textMuted flex items-center justify-between">
            <span>DDA Assay Method: FTIR Ratio (A1655 / A3450)</span>
            <span className="text-cyan-glow">USP/EP Biopolymer Standard</span>
          </div>
        </div>
      </div>

      {/* Record Quality Observation Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Record Chitosan Laboratory Observation"
        subtitle="Empirical Quality Control Entry • BioValor’26 Verified Protocol"
        maxWidth="lg"
      >
        <form onSubmit={handleCreateBatch} className="space-y-4 font-mono text-xs">
          <div>
            <label className="text-textSecondary block mb-1">Batch Identifier</label>
            <input
              type="text"
              required
              value={newBatchId}
              onChange={(e) => setNewBatchId(e.target.value)}
              className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Degree of Deacetylation (% DDA)</label>
              <input
                type="number"
                step="0.1"
                min="50"
                max="99.9"
                value={newDda}
                onChange={(e) => setNewDda(e.target.value)}
                placeholder="e.g. 88.4"
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Moisture Content (%)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="25"
                value={newMoisture}
                onChange={(e) => setNewMoisture(e.target.value)}
                placeholder="e.g. 6.8"
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Molecular Weight (kDa)</label>
              <input
                type="number"
                value={newMw}
                onChange={(e) => setNewMw(e.target.value)}
                placeholder="e.g. 215"
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Ash Content (%)</label>
              <input
                type="number"
                step="0.01"
                value={newAsh}
                onChange={(e) => setNewAsh(e.target.value)}
                placeholder="e.g. 0.42"
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-textSecondary block mb-1">Quality Control Analyst Notes</label>
            <textarea
              rows={2}
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-midnight hover:bg-elevated text-textSecondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-glow text-obsidian font-bold tracking-wider hover:opacity-95"
            >
              Commit Measured QC Record
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
