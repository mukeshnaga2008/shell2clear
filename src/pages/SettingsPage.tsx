import React, { useState } from 'react';
import { Settings, RotateCcw, Shield, Database, Sparkles, CheckCircle, Info } from 'lucide-react';

interface SettingsPageProps {
  onResetAllData: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onResetAllData }) => {
  const [currencyUnit, setCurrencyUnit] = useState<'INR' | 'USD'>('INR');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isResetSuccess, setIsResetSuccess] = useState(false);

  const handleReset = () => {
    onResetAllData();
    setIsResetSuccess(true);
    setTimeout(() => setIsResetSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
            SYSTEM PREFERENCES
          </span>
          <span className="text-xs font-mono text-textMuted">• Configuration & Cache</span>
        </div>
        <h2 className="text-2xl font-black text-textPrimary tracking-tight">
          Platform Settings & Engineering Preferences
        </h2>
      </div>

      {/* Preferences Section */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-6 shadow-xl space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary border-b border-borderDark pb-3">
          1. Units & Nomenclature
        </h3>

        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-midnight border border-borderDark">
            <div>
              <span className="text-textPrimary font-bold block">Base Currency Currency Format</span>
              <span className="text-textMuted text-[11px]">Default: Indian Rupee (₹ INR) for BioValor’26 national standard</span>
            </div>
            <select
              value={currencyUnit}
              onChange={(e) => setCurrencyUnit(e.target.value as any)}
              className="bg-elevated border border-borderDark rounded-lg px-3 py-1.5 text-cyan-glow font-bold outline-none cursor-pointer"
            >
              <option value="INR">₹ INR (Indian Rupee)</option>
              <option value="USD">$ USD (US Dollar)</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-midnight border border-borderDark">
            <div>
              <span className="text-textPrimary font-bold block">Water Measurement Units</span>
              <span className="text-textMuted text-[11px]">Turbidity: NTU • Colour: Pt-Co (Hazen) • Volume: m³ (Metric)</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-elevated text-emerald-neon font-bold">Standard Metric</span>
          </div>
        </div>
      </div>

      {/* Accessibility & Motion */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-6 shadow-xl space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary border-b border-borderDark pb-3">
          2. Motion & Accessibility
        </h3>

        <div className="flex items-center justify-between p-3 rounded-xl bg-midnight border border-borderDark font-mono text-xs">
          <div>
            <span className="text-textPrimary font-bold block">Reduced Motion Mode</span>
            <span className="text-textMuted text-[11px]">Minimizes 3D rotation and particle transitions for lower GPU utilization</span>
          </div>
          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              reducedMotion
                ? 'bg-biotech text-obsidian'
                : 'bg-elevated text-textSecondary'
            }`}
          >
            {reducedMotion ? 'ENABLED' : 'DISABLED'}
          </button>
        </div>
      </div>

      {/* Local Data Storage & Reset */}
      <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-6 shadow-xl space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary border-b border-borderDark pb-3">
          3. Browser Storage & Prototype Reset
        </h3>

        <div className="space-y-3 font-mono text-xs">
          <p className="text-textSecondary">
            Shell2Clear runs 100% client-side with no mandatory cloud dependency or external tracking. User-entered experimental records and simulation parameters are stored in your browser's private local storage.
          </p>

          {isResetSuccess && (
            <div className="p-3 rounded-xl bg-biotech/15 border border-biotech text-biotech-light flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>All simulation parameters and experimental cache reset to original factory benchmarks.</span>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-midnight hover:bg-elevated border border-amber-500/40 text-amber-neon hover:text-white font-bold transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Prototype Data to Defaults</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hackathon Credentials Info */}
      <div className="p-4 rounded-2xl bg-midnight/70 border border-borderDark font-mono text-xs text-textMuted flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Shield className="w-4 h-4 text-cyan-glow" />
          <span>BioValor’26 Hackathon Prototype — Waste to Wealth Track</span>
        </div>
        <span className="text-textPrimary">Release v2.6.0 (Autonomous Local Client)</span>
      </div>
    </div>
  );
};
