import React from 'react';
import { ArrowRight, RotateCw, Sparkles, Droplets, Shell, Recycle } from 'lucide-react';

interface CircularProcessRingProps {
  currentStageId?: number;
}

export const CircularProcessRing: React.FC<CircularProcessRingProps> = ({ currentStageId = 1 }) => {
  const steps = [
    { title: 'Shell Waste Feedstock', subtitle: 'Shrimp & crab carapaces', color: '#FFBF69', icon: '🦐' },
    { title: 'Deproteinization', subtitle: 'Alkaline digestion (NaOH)', color: '#00D6B0', icon: '⚗️' },
    { title: 'Demineralization', subtitle: 'Acid dissolution of CaCO3', color: '#32E6FF', icon: '🧪' },
    { title: 'Purified Chitin', subtitle: 'Insoluble α-chitin polymer', color: '#65FF9A', icon: '🧬' },
    { title: 'Deacetylation', subtitle: 'Concentrated 50% caustic', color: '#38BDF8', icon: '🔥' },
    { title: 'Bio-Chitosan Flocculant', subtitle: 'Polycationic powder (DD>85%)', color: '#A78BFA', icon: '✨' },
    { title: 'Textile Effluent Treatment', subtitle: 'Dye charge neutralization', color: '#34D399', icon: '💧' },
    { title: 'Polished Clean Water', subtitle: '<30 NTU, non-toxic reuse', color: '#60A5FA', icon: '🌊' },
    { title: 'Circular Organic Residues', subtitle: 'Bio-fertilizer / Soil conditioner', color: '#F87171', icon: '🌱' },
  ];

  return (
    <div className="bg-graphite/70 backdrop-blur-md rounded-2xl border border-borderDark p-5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[11px] font-mono text-cyan-glow uppercase tracking-wider font-semibold">
            Closed-Loop Value Chain
          </span>
          <h3 className="text-base font-bold text-textPrimary tracking-tight">
            Circular Bio-Refinery & Treatment Flow
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-biotech/10 border border-biotech/30 text-[11px] font-mono text-biotech-light">
          <Recycle className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Waste to Wealth</span>
        </div>
      </div>

      {/* Grid of Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2 relative">
        {steps.map((step, idx) => {
          const isCurrent = Math.ceil((currentStageId / 18) * steps.length) === idx + 1;

          return (
            <div
              key={step.title}
              className={`p-3 rounded-xl border flex flex-col justify-between transition-all relative ${
                isCurrent
                  ? 'bg-midnight border-cyan-glow shadow-[0_0_15px_-3px_rgba(50,230,255,0.3)] ring-1 ring-cyan-glow -translate-y-0.5'
                  : 'bg-midnight/50 border-borderDark/80 hover:border-borderDark hover:bg-midnight'
              }`}
            >
              <div>
                <div className="text-xl mb-1">{step.icon}</div>
                <div className="text-[10px] font-mono text-textMuted uppercase">Step {idx + 1}</div>
                <div className="text-xs font-bold text-textPrimary leading-tight mt-0.5">
                  {step.title}
                </div>
              </div>
              <div className="text-[10px] text-textSecondary mt-2 leading-tight">
                {step.subtitle}
              </div>

              {/* Step connector arrow on desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-borderDark">
                  →
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
