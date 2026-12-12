import React from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Zap,
  Activity,
  Layers,
} from 'lucide-react';
import { ProcessStage } from '../../types';

interface StageControlBarProps {
  currentStage: ProcessStage;
  currentStageIndex: number;
  totalStages: number;
  isPlaying: boolean;
  speedMultiplier: number;
  flowAnimationEnabled: boolean;
  onStart: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onSetSpeed: (speed: number) => void;
  onToggleFlowAnimation: () => void;
  onSelectStageIndex: (index: number) => void;
  stages: ProcessStage[];
}

export const StageControlBar: React.FC<StageControlBarProps> = ({
  currentStage,
  currentStageIndex,
  totalStages,
  isPlaying,
  speedMultiplier,
  flowAnimationEnabled,
  onStart,
  onPause,
  onNext,
  onPrevious,
  onReset,
  onSetSpeed,
  onToggleFlowAnimation,
  onSelectStageIndex,
  stages,
}) => {
  return (
    <div className="bg-graphite/90 backdrop-blur-xl border border-borderDark rounded-2xl p-4 shadow-xl">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Left: Active Stage Info */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="w-12 h-12 rounded-xl bg-midnight border border-cyan-glow/30 flex flex-col items-center justify-center shrink-0 shadow-[0_0_15px_-3px_rgba(50,230,255,0.2)]">
            <span className="text-[10px] font-mono text-textMuted uppercase">STG</span>
            <span className="text-base font-mono font-black text-cyan-glow">
              {(currentStageIndex + 1).toString().padStart(2, '0')}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-biotech tracking-wider font-semibold">
                {currentStage.zoneId.replace('_', ' ')}
              </span>
              <span className="text-[11px] text-textMuted">• Est. {currentStage.durationMinutes}m</span>
            </div>
            <h3 className="text-sm lg:text-base font-bold text-textPrimary truncate">
              {currentStage.name}
            </h3>
            <p className="text-xs text-textSecondary truncate hidden sm:block">
              Input: {currentStage.inputMaterial} → Output: {currentStage.outputMaterial}
            </p>
          </div>
        </div>

        {/* Center: Playback Controls */}
        <div className="flex items-center gap-2">
          {/* Previous Stage */}
          <button
            onClick={onPrevious}
            disabled={currentStageIndex === 0}
            className="p-2.5 rounded-xl bg-midnight hover:bg-elevated border border-borderDark disabled:opacity-30 disabled:pointer-events-none text-textSecondary hover:text-white transition-all"
            title="Previous Stage"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Play / Pause Primary Action */}
          <button
            onClick={isPlaying ? onPause : onStart}
            className={`px-5 py-2.5 rounded-xl font-bold font-mono text-xs tracking-wider flex items-center gap-2 transition-all shadow-lg ${
              isPlaying
                ? 'bg-amber-neon text-obsidian shadow-[0_0_20px_-3px_rgba(255,191,105,0.4)] hover:bg-amber-400'
                : 'bg-gradient-to-r from-cyan-glow to-biotech text-obsidian shadow-[0_0_20px_-3px_rgba(50,230,255,0.4)] hover:opacity-95'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-obsidian" />
                <span>PAUSE CYCLE</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-obsidian" />
                <span>RESUME CYCLE</span>
              </>
            )}
          </button>

          {/* Next Stage */}
          <button
            onClick={onNext}
            disabled={currentStageIndex === totalStages - 1}
            className="p-2.5 rounded-xl bg-midnight hover:bg-elevated border border-borderDark disabled:opacity-30 disabled:pointer-events-none text-textSecondary hover:text-white transition-all"
            title="Next Stage"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          {/* Reset */}
          <button
            onClick={onReset}
            className="p-2.5 rounded-xl bg-midnight hover:bg-elevated border border-borderDark text-textSecondary hover:text-amber-neon transition-all"
            title="Reset to Stage 1"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Simulation Speed & Flow Toggle */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Speed Selector */}
          <div className="flex items-center bg-midnight rounded-xl p-1 border border-borderDark">
            {[1, 2, 4].map((spd) => (
              <button
                key={spd}
                onClick={() => onSetSpeed(spd)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  speedMultiplier === spd
                    ? 'bg-cyan-glow text-obsidian shadow-sm'
                    : 'text-textSecondary hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Particle Flow Animation Toggle */}
          <button
            onClick={onToggleFlowAnimation}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium border transition-all ${
              flowAnimationEnabled
                ? 'bg-biotech/15 border-biotech text-biotech-light shadow-[0_0_12px_-2px_rgba(0,214,176,0.3)]'
                : 'bg-midnight border-borderDark text-textMuted'
            }`}
            title="Toggle Animated Material Particles"
          >
            <Zap className={`w-3.5 h-3.5 ${flowAnimationEnabled ? 'text-biotech fill-biotech' : ''}`} />
            <span>{flowAnimationEnabled ? 'FLOW ON' : 'FLOW OFF'}</span>
          </button>

          {/* Stage Dropdown Selector */}
          <select
            value={currentStageIndex}
            onChange={(e) => onSelectStageIndex(Number(e.target.value))}
            className="bg-midnight border border-borderDark text-xs font-mono text-textPrimary px-3 py-1.5 rounded-xl focus:border-cyan-glow outline-none cursor-pointer"
          >
            {stages.map((st, idx) => (
              <option key={st.id} value={idx}>
                {st.id.toString().padStart(2, '0')}. {st.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
