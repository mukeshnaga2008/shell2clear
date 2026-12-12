import React from 'react';
import { ProcessStage, SimulationEventLog, EquipmentItem } from '../types';
import { StageControlBar } from '../components/simulation/StageControlBar';
import { ProcessTimeline } from '../components/simulation/ProcessTimeline';
import { IllustrativeBanner } from '../components/common/IllustrativeBanner';
import { FACILITY_EQUIPMENT } from '../data/facilityEquipment';
import {
  Cpu,
  FlaskConical,
  Gauge,
  Thermometer,
  RotateCw,
  Clock,
  ArrowRight,
  Terminal,
  Activity,
  CheckCircle,
  AlertTriangle,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ProcessSimulatorPageProps {
  stages: ProcessStage[];
  currentStage: ProcessStage;
  currentStageIndex: number;
  totalStages: number;
  overallProgress: number;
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
  eventLogs: SimulationEventLog[];
  onSelectEquipment: (id: string) => void;
  onNavigateTo3D: () => void;
}

export const ProcessSimulatorPage: React.FC<ProcessSimulatorPageProps> = ({
  stages,
  currentStage,
  currentStageIndex,
  totalStages,
  overallProgress,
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
  eventLogs,
  onSelectEquipment,
  onNavigateTo3D,
}) => {
  // Active equipment objects
  const activeEquipments = FACILITY_EQUIPMENT.filter((eq) =>
    currentStage.activeEquipment.includes(eq.id)
  );

  return (
    <div className="space-y-6 pb-12">
      <IllustrativeBanner customMessage="The Process Simulator models sequential stoichiometric batch conversion across 18 deterministic stages. Kinetic parameters are illustrative engineering baselines." />

      {/* Playback Control Bar */}
      <StageControlBar
        currentStage={currentStage}
        currentStageIndex={currentStageIndex}
        totalStages={totalStages}
        isPlaying={isPlaying}
        speedMultiplier={speedMultiplier}
        flowAnimationEnabled={flowAnimationEnabled}
        onStart={onStart}
        onPause={onPause}
        onNext={onNext}
        onPrevious={onPrevious}
        onReset={onReset}
        onSetSpeed={onSetSpeed}
        onToggleFlowAnimation={onToggleFlowAnimation}
        onSelectStageIndex={onSelectStageIndex}
        stages={stages}
      />

      {/* Main Process Stage Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Stage Scientific Blueprint Card */}
        <div className="lg:col-span-8 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-6 shadow-xl space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-borderDark pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
                  STAGE {currentStage.id} OF {totalStages}
                </span>
                <span className="text-xs font-mono uppercase text-biotech font-semibold">
                  {currentStage.zoneId.replace('_', ' ')}
                </span>
              </div>
              <h2 className="text-xl lg:text-2xl font-black text-textPrimary tracking-tight">
                {currentStage.name}
              </h2>
            </div>

            <div className="text-right font-mono shrink-0">
              <span className="text-xs text-textMuted block">Stage Progress</span>
              <span className="text-2xl font-black text-cyan-glow">
                {currentStage.progressPercent}%
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="p-4 rounded-xl bg-midnight border border-borderDark text-sm text-textSecondary leading-relaxed">
            {currentStage.description}
          </div>

          {/* Material Input -> Output Transformation Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-midnight/90 border border-amber-500/20">
              <span className="text-[10px] font-mono text-amber-neon uppercase tracking-wider block mb-1">
                Material Inflow
              </span>
              <div className="text-sm font-bold text-textPrimary">
                {currentStage.inputMaterial}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-midnight/90 border border-biotech/20">
              <span className="text-[10px] font-mono text-biotech uppercase tracking-wider block mb-1">
                Material Outflow / Yield
              </span>
              <div className="text-sm font-bold text-textPrimary">
                {currentStage.outputMaterial}
              </div>
            </div>
          </div>

          {/* Operating Conditions Grid */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-textSecondary mb-3 font-semibold">
              Process Operating Conditions & Control Setpoints
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-elevated/70 border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
                  <Thermometer className="w-3 h-3 text-amber-neon" /> Temperature
                </div>
                <div className="text-sm font-bold text-textPrimary mt-1">
                  {currentStage.operatingConditions.temperatureC || 'Ambient (25°C)'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-elevated/70 border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
                  <RotateCw className="w-3 h-3 text-cyan-glow" /> Agitation
                </div>
                <div className="text-sm font-bold text-textPrimary mt-1">
                  {currentStage.operatingConditions.rpm ? `${currentStage.operatingConditions.rpm} RPM` : 'Static / Gravity'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-elevated/70 border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
                  <Gauge className="w-3 h-3 text-biotech" /> pH Control
                </div>
                <div className="text-sm font-bold text-textPrimary mt-1">
                  {currentStage.operatingConditions.phRange || 'Neutral (6.8 - 7.4)'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-elevated/70 border border-borderDark">
                <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-neon" /> Batch Time
                </div>
                <div className="text-sm font-bold text-textPrimary mt-1">
                  {currentStage.operatingConditions.duration || `${currentStage.durationMinutes} mins`}
                </div>
              </div>
            </div>
          </div>

          {/* Key Science Note */}
          <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20 flex items-start gap-3">
            <FlaskConical className="w-5 h-5 text-cyan-glow shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-mono font-bold text-cyan-glow uppercase tracking-wider block">
                Bioprocess Engineering Principle
              </span>
              <p className="text-xs text-textSecondary mt-1 leading-relaxed">
                {currentStage.keyScienceNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Active Equipment & Live Event Feed */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Equipment Card */}
          <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-borderDark">
              <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                Active Equipment ({activeEquipments.length})
              </h3>
              <button
                onClick={onNavigateTo3D}
                className="text-xs font-mono text-cyan-glow hover:underline flex items-center gap-1"
              >
                View in 3D →
              </button>
            </div>

            <div className="space-y-3">
              {activeEquipments.map((eq) => (
                <div
                  key={eq.id}
                  onClick={() => onSelectEquipment(eq.id)}
                  className="p-3 rounded-xl bg-midnight border border-borderDark hover:border-cyan-glow/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-cyan-glow group-hover:text-biotech transition-colors">
                      {eq.tag}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-elevated text-textMuted border border-borderDark">
                      {eq.type}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-textPrimary">{eq.name}</h4>
                  <p className="text-[11px] text-textMuted mt-1 line-clamp-2">{eq.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Telemetry Event Stream */}
          <div className="bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-borderDark">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-glow" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                  Simulation Telemetry
                </h3>
              </div>
              <span className="text-[10px] font-mono text-biotech animate-pulse">● LIVE</span>
            </div>

            <div className="h-56 overflow-y-auto space-y-2 font-mono text-xs pr-1">
              {eventLogs.slice(0, 15).map((log) => (
                <div key={log.id} className="p-2 rounded-lg bg-midnight/80 border border-borderDark/60 text-[11px]">
                  <div className="flex items-center justify-between text-[10px] text-textMuted">
                    <span className="text-cyan-glow font-bold">STG {log.stageId}</span>
                    <span>{log.timestamp}</span>
                  </div>
                  <p className="text-textSecondary mt-0.5">{log.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 18 Stages Timeline */}
      <ProcessTimeline
        stages={stages}
        currentStageIndex={currentStageIndex}
        onSelectStage={onSelectStageIndex}
      />
    </div>
  );
};
