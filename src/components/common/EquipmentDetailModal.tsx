import React from 'react';
import { EquipmentItem, ProcessStage } from '../../types';
import { Modal } from './Modal';
import { Settings2, Cpu, Wrench, Shield, CheckCircle, Zap, Activity } from 'lucide-react';
import { PROCESS_STAGES } from '../../data/processStages';
import { FACILITY_ZONES } from '../../data/facilityEquipment';

interface EquipmentDetailModalProps {
  equipment: EquipmentItem | null;
  onClose: () => void;
  onJumpToStage?: (stageIndex: number) => void;
}

export const EquipmentDetailModal: React.FC<EquipmentDetailModalProps> = ({
  equipment,
  onClose,
  onJumpToStage,
}) => {
  if (!equipment) return null;

  const zone = FACILITY_ZONES.find((z) => z.id === equipment.zoneId);

  // Find process stages using this equipment
  const relatedStages = PROCESS_STAGES.filter((st) =>
    st.activeEquipment.includes(equipment.id)
  );

  return (
    <Modal
      isOpen={!!equipment}
      onClose={onClose}
      title={`${equipment.tag} — ${equipment.name}`}
      subtitle={`Industrial Specification Dossier • ${zone?.name || equipment.zoneId}`}
      maxWidth="xl"
    >
      <div className="space-y-4">
        {/* Top Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-md bg-midnight border border-cyan-glow/40 text-xs font-mono font-bold text-cyan-glow">
            TAG: {equipment.tag}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-biotech/10 border border-biotech/30 text-xs font-mono text-biotech-light flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-biotech animate-pulse" />
            STATUS: {equipment.status.toUpperCase()}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-elevated border border-borderDark text-xs font-mono text-textSecondary">
            TYPE: {equipment.type.toUpperCase()}
          </span>
        </div>

        {/* Description */}
        <div className="p-3.5 rounded-xl bg-midnight border border-borderDark text-xs text-textPrimary leading-relaxed">
          {equipment.description}
        </div>

        {/* Engineering Specifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
          <div className="p-3 rounded-xl bg-elevated/60 border border-borderDark">
            <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
              <Activity className="w-3 h-3 text-cyan-glow" /> Design Capacity
            </div>
            <div className="text-sm font-bold text-textPrimary mt-1">
              {equipment.capacity}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-elevated/60 border border-borderDark">
            <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-neon" /> Power Rating
            </div>
            <div className="text-sm font-bold text-textPrimary mt-1">
              {equipment.powerRating}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-elevated/60 border border-borderDark">
            <div className="text-[10px] text-textMuted uppercase flex items-center gap-1">
              <Shield className="w-3 h-3 text-biotech" /> Material (MOC)
            </div>
            <div className="text-xs font-bold text-textPrimary mt-1 truncate" title={equipment.materialOfConstruction}>
              {equipment.materialOfConstruction}
            </div>
          </div>
        </div>

        {/* Associated Process Stages */}
        <div className="pt-2">
          <div className="text-xs font-mono text-textSecondary uppercase tracking-wider mb-2 font-semibold">
            Associated Bioprocess Stages ({relatedStages.length})
          </div>
          <div className="space-y-2">
            {relatedStages.map((st) => (
              <div
                key={st.id}
                className="p-2.5 rounded-xl bg-midnight border border-borderDark flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-cyan-glow font-bold">
                    STG {st.id.toString().padStart(2, '0')}
                  </span>
                  <span className="text-textPrimary font-medium">{st.name}</span>
                </div>

                {onJumpToStage && (
                  <button
                    onClick={() => {
                      onJumpToStage(st.id - 1);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded bg-elevated hover:bg-cyan-glow/20 text-[11px] font-mono text-cyan-glow transition-colors"
                  >
                    Engage Stage →
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
