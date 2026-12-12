import React, { useState } from 'react';
import { AlertTriangle, X, ShieldAlert, FlaskConical } from 'lucide-react';

interface IllustrativeBannerProps {
  customMessage?: string;
  collapsible?: boolean;
}

export const IllustrativeBanner: React.FC<IllustrativeBannerProps> = ({
  customMessage,
  collapsible = true,
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-midnight to-amber-500/5 border-l-4 border-l-amber-neon border-y border-r border-amber-500/20 px-4 py-2.5 rounded-lg mb-4 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-amber-500/20 text-amber-neon shrink-0 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold tracking-wider text-amber-neon uppercase bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30">
                ILLUSTRATIVE DATA — NOT EXPERIMENTALLY VALIDATED
              </span>
              <span className="text-xs text-textSecondary hidden md:inline">
                BioValor’26 Technical Protocol Notice
              </span>
            </div>
            <p className="text-xs text-textMuted mt-0.5 leading-relaxed">
              {customMessage ||
                'Values displayed herein reflect stoichiometric simulations, engineering planning assumptions, and literature baseline approximations. Actual industrial performance, regulatory discharge limits, and batch yields require local pilot laboratory verification.'}
            </p>
          </div>
        </div>

        {collapsible && (
          <button
            onClick={() => setIsDismissed(true)}
            className="p-1 rounded text-textMuted hover:text-textPrimary hover:bg-white/5 transition-colors"
            title="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
