import React from 'react';
import { LucideIcon, Info } from 'lucide-react';
import { ScientificBadge, ScientificProvenance } from './ScientificBadge';

interface KpiCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: LucideIcon;
  badge?: ScientificProvenance;
  tooltip?: string;
  status?: 'optimal' | 'warning' | 'normal' | 'neutral';
  trend?: string;
  trendPositive?: boolean;
  subtext?: string;
  className?: string;
  onClick?: () => void;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  unit,
  icon: Icon,
  badge = 'simulated',
  tooltip,
  status = 'normal',
  trend,
  trendPositive,
  subtext,
  className = '',
  onClick,
}) => {
  const statusBorderColors = {
    optimal: 'border-biotech/40 hover:border-biotech',
    warning: 'border-amber-neon/40 hover:border-amber-neon',
    normal: 'border-borderDark hover:border-cyan-glow/40',
    neutral: 'border-borderDark hover:border-borderDark',
  };

  const statusGlowColors = {
    optimal: 'group-hover:shadow-[0_0_20px_-3px_rgba(0,214,176,0.25)]',
    warning: 'group-hover:shadow-[0_0_20px_-3px_rgba(255,191,105,0.25)]',
    normal: 'group-hover:shadow-[0_0_20px_-3px_rgba(50,230,255,0.2)]',
    neutral: '',
  };

  return (
    <div
      onClick={onClick}
      className={`group relative bg-graphite/80 backdrop-blur-md rounded-xl p-4 border transition-all duration-300 ${statusBorderColors[status]} ${statusGlowColors[status]} ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''} ${className}`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="p-2 rounded-lg bg-midnight/90 border border-borderDark text-cyan-glow group-hover:text-biotech transition-colors">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <span className="text-xs font-semibold uppercase tracking-wider text-textSecondary">{label}</span>
        </div>
        {badge && <ScientificBadge type={badge} size="sm" />}
      </div>

      {/* Main KPI Value */}
      <div className="flex items-baseline gap-1.5 my-2">
        <span className="text-2xl lg:text-3xl font-extrabold tracking-tight font-mono text-textPrimary group-hover:text-white transition-colors">
          {value}
        </span>
        {unit && <span className="text-sm font-medium text-textSecondary">{unit}</span>}
      </div>

      {/* Footer Info / Trend / Tooltip */}
      <div className="flex items-center justify-between text-xs text-textMuted mt-2 pt-2 border-t border-borderDark/60">
        {trend ? (
          <div className="flex items-center gap-1 font-mono">
            <span className={trendPositive ? 'text-emerald-neon' : 'text-amber-neon'}>
              {trendPositive ? '▲' : '▼'} {trend}
            </span>
          </div>
        ) : subtext ? (
          <span className="truncate">{subtext}</span>
        ) : (
          <span className="text-[11px] text-textMuted">Shell2Clear BioProcess Core</span>
        )}

        {tooltip && (
          <div className="relative group/tip cursor-help">
            <Info className="w-3.5 h-3.5 text-textMuted hover:text-cyan-glow transition-colors" />
            <div className="absolute right-0 bottom-full mb-1.5 hidden group-hover/tip:block w-48 p-2 text-[11px] font-normal leading-tight rounded-md bg-midnight border border-cyan-glow/30 text-textPrimary shadow-xl z-50 pointer-events-none">
              {tooltip}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
