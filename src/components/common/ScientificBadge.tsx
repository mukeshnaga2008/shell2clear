import React from 'react';

export type ScientificProvenance = 'simulated' | 'measured' | 'assumption' | 'verified' | 'unvalidated';

interface ScientificBadgeProps {
  type: ScientificProvenance;
  className?: string;
  size?: 'sm' | 'md';
}

export const ScientificBadge: React.FC<ScientificBadgeProps> = ({ type, className = '', size = 'sm' }) => {
  const configs = {
    simulated: {
      text: 'SIMULATED / MODELLED',
      bg: 'bg-cyan-500/10 text-cyan-glow border-cyan-500/30',
      dot: 'bg-cyan-glow',
    },
    measured: {
      text: 'MEASURED DATA',
      bg: 'bg-emerald-500/10 text-emerald-neon border-emerald-500/30',
      dot: 'bg-emerald-neon',
    },
    assumption: {
      text: 'PLANNING ASSUMPTION',
      bg: 'bg-amber-500/10 text-amber-neon border-amber-500/30',
      dot: 'bg-amber-neon',
    },
    verified: {
      text: 'QC VERIFIED',
      bg: 'bg-biotech/10 text-biotech-light border-biotech/30',
      dot: 'bg-biotech',
    },
    unvalidated: {
      text: 'NOT VALIDATED',
      bg: 'bg-critical/10 text-critical border-critical/30',
      dot: 'bg-critical',
    },
  };

  const config = configs[type] || configs.simulated;
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-medium rounded-full border uppercase tracking-wider ${config.bg} ${padding} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} animate-pulse`} />
      {config.text}
    </span>
  );
};
