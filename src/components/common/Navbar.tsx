import React, { useState } from 'react';
import {
  Activity,
  Maximize2,
  Minimize2,
  RotateCcw,
  Download,
  Terminal,
  ShieldCheck,
  AlertCircle,
  Menu,
} from 'lucide-react';
import { ProcessStage } from '../../types';

interface NavbarProps {
  currentPageTitle: string;
  currentStage: ProcessStage;
  isPlaying: boolean;
  onResetSimulation: () => void;
  onExportReport: () => void;
  onToggleLogDrawer: () => void;
  logCount: number;
  onToggleSidebarMobile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPageTitle,
  currentStage,
  isPlaying,
  onResetSimulation,
  onExportReport,
  onToggleLogDrawer,
  logCount,
  onToggleSidebarMobile,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <header className="h-16 px-4 lg:px-6 bg-midnight/90 backdrop-blur-xl border-b border-borderDark flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebarMobile}
          className="lg:hidden p-2 rounded-lg bg-graphite border border-borderDark text-textSecondary hover:text-white"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <h1 className="text-base lg:text-lg font-bold text-textPrimary tracking-tight">
            {currentPageTitle}
          </h1>

          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-borderDark" />

          {/* Current Stage Indicator */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-graphite/90 border border-borderDark text-xs font-mono">
            <span className="text-textMuted">STG {currentStage.id.toString().padStart(2, '0')}:</span>
            <span className="text-cyan-glow font-medium truncate max-w-[200px] lg:max-w-[280px]">
              {currentStage.name}
            </span>
            <span
              className={`w-2 h-2 rounded-full ${
                isPlaying ? 'bg-biotech animate-ping' : 'bg-amber-neon'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Illustrative Warning Pill */}
        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-neon" title="Planning calculations are illustrative and separated from actual measured observations">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold">ILLUSTRATIVE MODEL DATA</span>
        </div>

        {/* Security / Offline Badge */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-graphite border border-borderDark text-[11px] font-mono text-textSecondary">
          <ShieldCheck className="w-3.5 h-3.5 text-biotech" />
          <span>OFFLINE LOCAL CLIENT</span>
        </div>

        {/* Action: Event Logs */}
        <button
          onClick={onToggleLogDrawer}
          className="relative p-2 rounded-lg bg-graphite hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-textSecondary hover:text-cyan-glow transition-all"
          title="Open Simulation Telemetry Logs"
        >
          <Terminal className="w-4 h-4" />
          {logCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-cyan-glow text-[10px] font-bold text-obsidian">
              {logCount > 99 ? '99+' : logCount}
            </span>
          )}
        </button>

        {/* Action: Reset Simulation */}
        <button
          onClick={onResetSimulation}
          className="p-2 rounded-lg bg-graphite hover:bg-elevated border border-borderDark hover:border-amber-neon/40 text-textSecondary hover:text-amber-neon transition-all"
          title="Reset Simulation to Initial Stage"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Action: Export Report */}
        <button
          onClick={onExportReport}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-biotech/15 hover:bg-biotech/25 border border-biotech/40 text-biotech-light text-xs font-semibold tracking-wide transition-all"
          title="Jump to Reports & Export Workspace"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Dossier</span>
        </button>

        {/* Action: Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-lg bg-graphite hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-textSecondary hover:text-cyan-glow transition-all"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
