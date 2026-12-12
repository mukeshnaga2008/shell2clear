import React, { useState } from 'react';
import { X, Trash2, Terminal, Filter, CheckCircle, AlertTriangle, Info, Play } from 'lucide-react';
import { SimulationEventLog } from '../../types';

interface EventLogDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: SimulationEventLog[];
  onClearLogs: () => void;
}

export const EventLogDrawer: React.FC<EventLogDrawerProps> = ({
  isOpen,
  onClose,
  logs,
  onClearLogs,
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const filteredLogs = logs.filter((log) => {
    const matchesFilter = filterType === 'all' || log.eventType === filterType;
    const matchesSearch =
      searchQuery === '' ||
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.stageName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getEventBadge = (type: SimulationEventLog['eventType']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-3.5 h-3.5 text-biotech shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-neon shrink-0" />;
      case 'action':
        return <Play className="w-3.5 h-3.5 text-cyan-glow shrink-0" />;
      default:
        return <Info className="w-3.5 h-3.5 text-textMuted shrink-0" />;
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-graphite border-l border-borderDark shadow-2xl flex flex-col backdrop-blur-2xl animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-4 border-b border-borderDark bg-midnight/90 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-glow">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-textPrimary tracking-tight">
              Simulation Telemetry Log
            </h3>
            <span className="text-[11px] font-mono text-textMuted">
              Deterministic Bioprocess Event Feed
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onClearLogs}
            className="p-1.5 rounded-lg text-textMuted hover:text-amber-neon hover:bg-elevated transition-colors"
            title="Clear Logs"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-textMuted hover:text-white hover:bg-elevated transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3 border-b border-borderDark/60 bg-midnight/40 flex items-center gap-2">
        <input
          type="text"
          placeholder="Filter messages or stages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-midnight border border-borderDark rounded-lg px-2.5 py-1 text-xs text-textPrimary placeholder:text-textMuted focus:border-cyan-glow outline-none font-mono"
        />

        <div className="flex items-center bg-midnight rounded-lg p-0.5 border border-borderDark text-[11px] font-mono">
          {['all', 'action', 'success', 'warning'].map((f) => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-2 py-0.5 rounded capitalize ${
                filterType === f
                  ? 'bg-elevated text-cyan-glow font-bold'
                  : 'text-textMuted hover:text-textSecondary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Log Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs">
        {filteredLogs.length === 0 ? (
          <div className="text-center py-12 text-textMuted">
            <Terminal className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p>No telemetry events match query</p>
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-2.5 rounded-lg bg-midnight/80 border border-borderDark/70 hover:border-cyan-glow/30 transition-all flex items-start gap-2.5"
            >
              {getEventBadge(log.eventType)}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[10px] text-textMuted mb-0.5">
                  <span className="text-cyan-glow/80 font-bold">
                    [STG {log.stageId}] {log.stageName}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
                <p className="text-textPrimary text-xs leading-relaxed break-words">
                  {log.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-borderDark bg-midnight/90 flex items-center justify-between text-[11px] font-mono text-textMuted">
        <span>Logged Events: {logs.length}</span>
        <span className="text-biotech">Realtime Synchronized</span>
      </div>
    </div>
  );
};
