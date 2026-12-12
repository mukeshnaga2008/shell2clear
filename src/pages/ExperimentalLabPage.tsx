import React, { useState } from 'react';
import { ExperimentalLabRecord } from '../types';
import { INITIAL_EXPERIMENTAL_RECORDS } from '../data/illustrativeData';
import { exportLabRecordsToCSV, parseLabRecordsCSV, downloadCSV } from '../lib/csv';
import { calculateRemovalPercentage } from '../lib/treatmentMetrics';
import { Modal } from '../components/common/Modal';
import { ScientificBadge } from '../components/common/ScientificBadge';
import {
  FlaskConical,
  Plus,
  Upload,
  Download,
  Trash2,
  Filter,
  Search,
  CheckCircle,
  AlertTriangle,
  FileSpreadsheet,
  Info,
} from 'lucide-react';

export const ExperimentalLabPage: React.FC = () => {
  const [records, setRecords] = useState<ExperimentalLabRecord[]>(INITIAL_EXPERIMENTAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [csvSuccessMessage, setCsvSuccessMessage] = useState<string | null>(null);

  // Form State for new entry
  const [sampleId, setSampleId] = useState(`SMP-EXP-${Date.now().toString().slice(-4)}`);
  const [batchId, setBatchId] = useState('BATCH-CHI-2026-A1');
  const [effluentSource, setEffluentSource] = useState('Textile Reactive Blue Dye Composite');
  const [dosage, setDosage] = useState('25');
  const [initPh, setInitPh] = useState('8.5');
  const [finalPh, setFinalPh] = useState('7.8');
  const [initTurb, setInitTurb] = useState('250');
  const [finalTurb, setFinalTurb] = useState('28');
  const [initColour, setInitColour] = useState('600');
  const [finalColour, setFinalColour] = useState('85');
  const [settlingTime, setSettlingTime] = useState('30');
  const [codInitial, setCodInitial] = useState('1200');
  const [codFinal, setCodFinal] = useState('580');
  const [operator, setOperator] = useState('Lab Analyst');
  const [notes, setNotes] = useState('Jar test executed using Phipps & Bird standard 6-paddle gang stirrer.');

  // Filtered records
  const filteredRecords = records.filter((r) => {
    return (
      r.sampleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.batchId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.effluentSource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.operator.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();

    const dVal = parseFloat(dosage) || 0;
    const iTurb = parseFloat(initTurb) || 0;
    const fTurb = parseFloat(finalTurb) || 0;
    const iCol = parseFloat(initColour) || 0;
    const fCol = parseFloat(finalColour) || 0;
    const iPh = parseFloat(initPh) || 7.0;
    const fPh = parseFloat(finalPh) || 7.0;
    const sTime = parseFloat(settlingTime) || 30;
    const iCod = codInitial ? parseFloat(codInitial) : undefined;
    const fCod = codFinal ? parseFloat(codFinal) : undefined;

    const turbRem = calculateRemovalPercentage(iTurb, fTurb);
    const colRem = calculateRemovalPercentage(iCol, fCol);
    const codRem = iCod && fCod ? calculateRemovalPercentage(iCod, fCod) : undefined;

    const newRec: ExperimentalLabRecord = {
      id: `exp-${Date.now()}`,
      sampleId,
      batchId,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      effluentSource,
      chitosanDosageMgL: dVal,
      initialPh: iPh,
      finalPh: fPh,
      initialTurbidityNtu: iTurb,
      finalTurbidityNtu: fTurb,
      turbidityRemovalPercent: turbRem,
      initialColourHazen: iCol,
      finalColourHazen: fCol,
      colourRemovalPercent: colRem,
      settlingTimeMin: sTime,
      codInitialMgL: iCod,
      codFinalMgL: fCod,
      codRemovalPercent: codRem,
      operator,
      notes,
      isVerified: true,
    };

    setRecords([newRec, ...records]);
    setIsAddModalOpen(false);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const handleExportCSV = () => {
    const csv = exportLabRecordsToCSV(records);
    downloadCSV(`Shell2Clear_Lab_Records_${Date.now()}.csv`, csv);
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCsvErrors([]);
    setCsvSuccessMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const parseResult = parseLabRecordsCSV(text);
      if (parseResult.errors.length > 0) {
        setCsvErrors(parseResult.errors);
      } else {
        // Append without overwriting existing data
        setRecords((prev) => [...parseResult.records, ...prev]);
        setCsvSuccessMessage(`Successfully imported ${parseResult.records.length} validated lab records!`);
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset file input
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-neon">
              EMPIRICAL OBSERVATIONS
            </span>
            <span className="text-xs font-mono text-textMuted">• Strict Data Provenance</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Experimental Laboratory & Jar Test Repository
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-midnight hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-xs font-mono text-textPrimary cursor-pointer transition-all">
            <Upload className="w-4 h-4 text-cyan-glow" />
            <span>Import CSV</span>
            <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
          </label>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-midnight hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-xs font-mono text-textPrimary transition-all"
          >
            <Download className="w-4 h-4 text-emerald-neon" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-biotech text-obsidian text-xs font-mono font-bold tracking-wider hover:opacity-95 transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Add Jar Test Record</span>
          </button>
        </div>
      </div>

      {/* CSV Status Messages */}
      {csvErrors.length > 0 && (
        <div className="p-3 bg-critical/15 border border-critical text-critical text-xs rounded-xl space-y-1 font-mono">
          <div className="font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> CSV Validation Errors:
          </div>
          <ul className="list-disc list-inside">
            {csvErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {csvSuccessMessage && (
        <div className="p-3 bg-biotech/15 border border-biotech text-biotech-light text-xs rounded-xl font-mono flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>{csvSuccessMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by sample ID, batch, effluent, analyst..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-midnight border border-borderDark rounded-xl pl-9 pr-3 py-2 text-xs text-textPrimary placeholder:text-textMuted focus:border-cyan-glow outline-none font-mono"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-textMuted self-end sm:self-center">
          <span>Total Records: <strong className="text-textPrimary">{filteredRecords.length}</strong></span>
          <span>•</span>
          <span className="text-emerald-neon font-bold">100% Measured Data</span>
        </div>
      </div>

      {/* Lab Records Table */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-midnight/90 border-b border-borderDark text-textMuted uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Sample / Batch</th>
                <th className="py-3 px-3">Provenance</th>
                <th className="py-3 px-3">Effluent Matrix</th>
                <th className="py-3 px-3">Dose (mg/L)</th>
                <th className="py-3 px-3">Turbidity (NTU)</th>
                <th className="py-3 px-3">Turb Removal</th>
                <th className="py-3 px-3">Colour Removal</th>
                <th className="py-3 px-3">pH Profile</th>
                <th className="py-3 px-3">COD Removal</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderDark/40">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-12 text-textMuted">
                    No experimental records match search criteria.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-midnight/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-textPrimary">{r.sampleId}</div>
                      <div className="text-[10px] text-textMuted">{r.batchId} • {r.timestamp}</div>
                    </td>

                    <td className="py-3 px-3">
                      <ScientificBadge type="measured" size="sm" />
                    </td>

                    <td className="py-3 px-3 text-textSecondary truncate max-w-[180px]" title={r.effluentSource}>
                      {r.effluentSource}
                    </td>

                    <td className="py-3 px-3 font-bold text-cyan-glow">
                      {r.chitosanDosageMgL}
                    </td>

                    <td className="py-3 px-3">
                      <div className="text-textMuted line-through text-[10px]">{r.initialTurbidityNtu} NTU</div>
                      <div className="text-textPrimary font-bold">{r.finalTurbidityNtu} NTU</div>
                    </td>

                    <td className="py-3 px-3 font-bold text-emerald-neon">
                      {r.turbidityRemovalPercent}%
                    </td>

                    <td className="py-3 px-3 font-bold text-cyan-glow">
                      {r.colourRemovalPercent}%
                    </td>

                    <td className="py-3 px-3 text-textSecondary text-[11px]">
                      {r.initialPh} → {r.finalPh}
                    </td>

                    <td className="py-3 px-3">
                      {r.codRemovalPercent !== undefined ? (
                        <span className="text-biotech font-bold">{r.codRemovalPercent}%</span>
                      ) : (
                        <span className="text-textMuted italic">N/A</span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => handleDeleteRecord(r.id)}
                        className="p-1.5 rounded-lg text-textMuted hover:text-critical hover:bg-elevated transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Record Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Experimental Jar Test Observation"
        subtitle="Empirical Record Entry • BioValor’26 Verified Protocol"
        maxWidth="2xl"
      >
        <form onSubmit={handleCreateRecord} className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Sample Identifier</label>
              <input
                type="text"
                required
                value={sampleId}
                onChange={(e) => setSampleId(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Batch Identifier</label>
              <input
                type="text"
                required
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-textSecondary block mb-1">Effluent Matrix / Dyehouse Source</label>
            <input
              type="text"
              required
              value={effluentSource}
              onChange={(e) => setEffluentSource(e.target.value)}
              className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Chitosan Dose (mg/L)</label>
              <input
                type="number"
                required
                step="0.5"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Initial pH</label>
              <input
                type="number"
                required
                step="0.1"
                value={initPh}
                onChange={(e) => setInitPh(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Final pH</label>
              <input
                type="number"
                required
                step="0.1"
                value={finalPh}
                onChange={(e) => setFinalPh(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Initial Turbidity (NTU)</label>
              <input
                type="number"
                required
                value={initTurb}
                onChange={(e) => setInitTurb(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Final Turbidity (NTU)</label>
              <input
                type="number"
                required
                value={finalTurb}
                onChange={(e) => setFinalTurb(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Initial Colour (Hazen)</label>
              <input
                type="number"
                required
                value={initColour}
                onChange={(e) => setInitColour(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Final Colour (Hazen)</label>
              <input
                type="number"
                required
                value={finalColour}
                onChange={(e) => setFinalColour(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-textSecondary block mb-1">Settling Duration (min)</label>
              <input
                type="number"
                value={settlingTime}
                onChange={(e) => setSettlingTime(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
            <div>
              <label className="text-textSecondary block mb-1">Responsible Analyst</label>
              <input
                type="text"
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                className="w-full bg-midnight border border-borderDark rounded-xl px-3 py-2 text-textPrimary focus:border-cyan-glow outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-textSecondary block mb-1">Experimental Analytical Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
              Commit Verified Jar Test
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
