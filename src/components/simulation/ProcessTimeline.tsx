import React from 'react';
import { ProcessStage } from '../../types';
import { CheckCircle2, Clock, PlayCircle } from 'lucide-react';

interface ProcessTimelineProps {
  stages: ProcessStage[];
  currentStageIndex: number;
  onSelectStage: (index: number) => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({
  stages,
  currentStageIndex,
  onSelectStage,
}) => {
  const zoneColors: Record<string, string> = {
    ZONE_A: 'text-amber-neon border-amber-neon/30 bg-amber-500/10',
    ZONE_B: 'text-biotech border-biotech/30 bg-biotech/10',
    ZONE_C: 'text-cyan-glow border-cyan-glow/30 bg-cyan-500/10',
    ZONE_D: 'text-emerald-neon border-emerald-neon/30 bg-emerald-500/10',
    ZONE_E: 'text-purple-400 border-purple-400/30 bg-purple-500/10',
    ZONE_F: 'text-rose-400 border-rose-400/30 bg-rose-500/10',
  };

  return (
    <div className="bg-graphite/90 backdrop-blur-xl border border-borderDark rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-borderDark">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
            Circular Bioprocess Sequence (18 Stages)
          </h3>
          <p className="text-xs text-textSecondary">
            Click any stage node to inspect active equipment, operational kinetics, and stoichiometric transitions.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-textMuted">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-biotech" /> Completed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse" /> Active
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-textMuted" /> Pending
          </span>
        </div>
      </div>

      {/* Horizontal Scrollable Stage Strip */}
      <div className="flex items-stretch gap-3 overflow-x-auto pb-4 pt-1 snap-x">
        {stages.map((stage, idx) => {
          const isActive = idx === currentStageIndex;
          const isCompleted = idx < currentStageIndex || stage.status === 'completed';
          const zoneStyle = zoneColors[stage.zoneId] || 'text-cyan-glow border-cyan-glow/30 bg-cyan-500/10';

          return (
            <button
              key={stage.id}
              onClick={() => onSelectStage(idx)}
              className={`shrink-0 w-64 text-left p-3.5 rounded-xl border transition-all relative flex flex-col justify-between group snap-start ${
                isActive
                  ? 'bg-midnight border-cyan-glow shadow-[0_0_20px_-3px_rgba(50,230,255,0.3)] ring-1 ring-cyan-glow'
                  : isCompleted
                  ? 'bg-midnight/60 border-biotech/30 hover:border-biotech hover:bg-midnight'
                  : 'bg-graphite/50 border-borderDark hover:border-borderDark/80 hover:bg-graphite'
              }`}
            >
              {/* Header: Stage number + Zone Tag */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono font-bold text-textPrimary">
                  STG {stage.id.toString().padStart(2, '0')}
                </span>
                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${zoneStyle}`}>
                  {stage.zoneId.replace('_', ' ')}
                </span>
              </div>

              {/* Title & Description */}
              <div className="mb-3">
                <h4
                  className={`text-xs font-bold leading-snug line-clamp-2 transition-colors ${
                    isActive ? 'text-cyan-glow' : 'text-textPrimary group-hover:text-cyan-glow'
                  }`}
                >
                  {stage.name}
                </h4>
                <p className="text-[11px] text-textMuted mt-1 line-clamp-2">
                  {stage.description}
                </p>
              </div>

              {/* Footer: Progress & Status */}
              <div className="pt-2 border-t border-borderDark/50 flex items-center justify-between text-[10px] font-mono">
                <div className="flex items-center gap-1.5">
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-biotech shrink-0" />
                  ) : isActive ? (
                    <PlayCircle className="w-3.5 h-3.5 text-cyan-glow animate-spin shrink-0" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-textMuted shrink-0" />
                  )}
                  <span className={isActive ? 'text-cyan-glow font-bold' : isCompleted ? 'text-biotech' : 'text-textMuted'}>
                    {isActive ? `${stage.progressPercent}% Active` : isCompleted ? 'Completed' : 'Pending'}
                  </span>
                </div>
                <span className="text-textSecondary">{stage.durationMinutes}m</span>
              </div>

              {/* Subtle top active indicator bar */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-glow to-biotech rounded-t-xl" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
