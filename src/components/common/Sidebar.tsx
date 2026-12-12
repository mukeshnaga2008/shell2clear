import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Boxes,
  Scale,
  Sparkles,
  Droplets,
  Coins,
  Leaf,
  FlaskConical,
  FileSpreadsheet,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
} from 'lucide-react';

export type NavPageId =
  | 'overview'
  | 'simulator'
  | 'plant3d'
  | 'material-balance'
  | 'chitosan-production'
  | 'wastewater'
  | 'cost-intelligence'
  | 'sustainability'
  | 'experimental-lab'
  | 'reports'
  | 'settings';

interface SidebarProps {
  currentPage: NavPageId;
  onSelectPage: (page: NavPageId) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  simulationProgress: number;
}

interface NavItem {
  id: NavPageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tag?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview Command', icon: LayoutDashboard },
  { id: 'simulator', label: 'Process Simulator', icon: Cpu, tag: '18 Stg' },
  { id: 'plant3d', label: '3D Facility Plant', icon: Boxes, tag: 'WebGL' },
  { id: 'material-balance', label: 'Material Balance', icon: Scale },
  { id: 'chitosan-production', label: 'Chitosan Production', icon: Sparkles },
  { id: 'wastewater', label: 'Wastewater Treatment', icon: Droplets, tag: 'JarTest' },
  { id: 'cost-intelligence', label: 'Cost Intelligence', icon: Coins, tag: '₹ INR' },
  { id: 'sustainability', label: 'Sustainability & Residuals', icon: Leaf },
  { id: 'experimental-lab', label: 'Experimental Lab', icon: FlaskConical, tag: 'Data' },
  { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet },
  { id: 'settings', label: 'System Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onSelectPage,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  simulationProgress,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 lg:z-30 flex flex-col bg-graphite/95 backdrop-blur-2xl border-r border-borderDark transition-all duration-300 select-none ${
          isCollapsed ? 'w-20' : 'w-72'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-borderDark bg-midnight/90">
          <div
            onClick={() => onSelectPage('overview')}
            className="flex items-center gap-3 cursor-pointer group overflow-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-midnight via-graphite to-elevated border border-cyan-glow/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_-3px_rgba(50,230,255,0.3)] group-hover:border-biotech transition-all">
              <span className="font-mono font-black text-lg bg-gradient-to-r from-cyan-glow to-biotech bg-clip-text text-transparent">
                S2C
              </span>
            </div>

            {!isCollapsed && (
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-sm tracking-widest text-textPrimary uppercase">
                    SHELL2CLEAR
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow animate-pulse" />
                </div>
                <span className="text-[10px] font-mono tracking-tight text-textMuted uppercase truncate">
                  BIOVALOR’26 | WASTE2WEALTH
                </span>
              </div>
            )}
          </div>

          {/* Collapse Toggle for Desktop */}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg bg-elevated hover:bg-borderDark text-textSecondary hover:text-white transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id);
                  onCloseMobile();
                }}
                title={isCollapsed ? item.label : undefined}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-midnight text-cyan-glow border border-cyan-glow/30 shadow-[0_0_15px_-4px_rgba(50,230,255,0.25)]'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-elevated/60 border border-transparent'
                }`}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-gradient-to-b from-cyan-glow to-biotech rounded-r-full" />
                )}

                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-cyan-glow' : 'text-textMuted group-hover:text-textSecondary'
                  }`}
                />

                {!isCollapsed && (
                  <div className="flex-1 flex items-center justify-between text-left truncate">
                    <span className="truncate">{item.label}</span>
                    {item.tag && (
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                          isActive
                            ? 'bg-cyan-500/10 text-cyan-glow border-cyan-500/20'
                            : 'bg-elevated text-textMuted border-borderDark'
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer with Simulation Progress */}
        <div className="p-3 border-t border-borderDark bg-midnight/70">
          {!isCollapsed ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-textSecondary">SIMULATION CYCLE</span>
                <span className="text-cyan-glow font-bold">{simulationProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-graphite rounded-full overflow-hidden border border-borderDark">
                <div
                  className="h-full bg-gradient-to-r from-cyan-glow via-biotech to-emerald-neon rounded-full transition-all duration-500"
                  style={{ width: `${simulationProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-textMuted font-mono">
                <span>ESTIMATED YIELD</span>
                <span className="text-textPrimary">124.95 kg CHI</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-midnight border border-cyan-glow/40 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-glow">
                {simulationProgress}%
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
