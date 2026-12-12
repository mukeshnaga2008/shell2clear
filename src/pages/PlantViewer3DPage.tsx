import React, { useState } from 'react';
import { PlantScene } from '../three/PlantScene';
import { ProcessStage, EquipmentItem } from '../types';
import { FACILITY_EQUIPMENT, FACILITY_ZONES } from '../data/facilityEquipment';
import {
  Boxes,
  Compass,
  FileCode,
  Layers,
  Search,
  Sparkles,
  Tag,
  Wrench,
  Zap,
  Info,
  HelpCircle,
  ExternalLink,
  Upload,
} from 'lucide-react';
import { Modal } from '../components/common/Modal';

interface PlantViewer3DPageProps {
  currentStage: ProcessStage;
  selectedEquipmentId: string | null;
  onSelectEquipment: (id: string) => void;
  flowAnimationEnabled: boolean;
  speedMultiplier: number;
}

export const PlantViewer3DPage: React.FC<PlantViewer3DPageProps> = ({
  currentStage,
  selectedEquipmentId,
  onSelectEquipment,
  flowAnimationEnabled,
  speedMultiplier,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [isBlenderGuideOpen, setIsBlenderGuideOpen] = useState(false);

  // Selected equipment object
  const selectedEquipment = FACILITY_EQUIPMENT.find(
    (eq) => eq.id === selectedEquipmentId
  );

  const filteredList = FACILITY_EQUIPMENT.filter((eq) => {
    const matchesZone = selectedZone === 'ALL' || eq.zoneId === selectedZone;
    const matchesSearch =
      searchQuery === '' ||
      eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar with Title & Blender Guide Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-glow">
              THREE.JS / WEBGL ENGINE
            </span>
            <span className="text-xs font-mono text-textMuted">• 24 Industrial Units</span>
          </div>
          <h2 className="text-2xl font-black text-textPrimary tracking-tight">
            Interactive 3D Bioprocess Facility
          </h2>
        </div>

        <button
          onClick={() => setIsBlenderGuideOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-midnight hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-xs font-mono text-cyan-glow transition-all"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Blender GLB Export Instructions</span>
        </button>
      </div>

      {/* Main 3D Canvas Scene */}
      <PlantScene
        currentStage={currentStage}
        selectedEquipmentId={selectedEquipmentId}
        onSelectEquipment={onSelectEquipment}
        flowAnimationEnabled={flowAnimationEnabled}
        speedMultiplier={speedMultiplier}
      />

      {/* Facility Equipment Catalog & Selected Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Filterable Equipment Registry Table */}
        <div className="lg:col-span-7 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-borderDark pb-3">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-textPrimary">
                Facility Equipment Registry
              </h3>
              <p className="text-xs text-textSecondary">
                Select any piece of machinery to focus the 3D viewport.
              </p>
            </div>

            {/* Zone Filter */}
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="bg-midnight border border-borderDark rounded-lg px-2.5 py-1 text-xs font-mono text-textPrimary focus:border-cyan-glow outline-none"
            >
              <option value="ALL">All Zones (6)</option>
              {FACILITY_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.code}: {z.name}
                </option>
              ))}
            </select>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tag (e.g. RCT-202) or equipment name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-midnight border border-borderDark rounded-xl pl-9 pr-3 py-2 text-xs text-textPrimary placeholder:text-textMuted focus:border-cyan-glow outline-none font-mono"
            />
          </div>

          {/* Equipment List */}
          <div className="h-64 overflow-y-auto space-y-2 pr-1 font-mono text-xs">
            {filteredList.map((eq) => {
              const isSelected = eq.id === selectedEquipmentId;
              const isActive = currentStage.activeEquipment.includes(eq.id);

              return (
                <div
                  key={eq.id}
                  onClick={() => onSelectEquipment(eq.id)}
                  className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-midnight border-cyan-glow shadow-[0_0_15px_-3px_rgba(50,230,255,0.3)]'
                      : isActive
                      ? 'bg-midnight/70 border-biotech/40 hover:border-biotech'
                      : 'bg-midnight/40 border-borderDark/70 hover:border-borderDark hover:bg-midnight'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-bold ${
                        isSelected
                          ? 'text-cyan-glow'
                          : isActive
                          ? 'text-biotech'
                          : 'text-textSecondary'
                      }`}
                    >
                      {eq.tag}
                    </span>
                    <span className="text-textPrimary font-sans font-medium text-xs truncate max-w-[240px]">
                      {eq.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-textMuted uppercase">{eq.type}</span>
                    <span className="px-1.5 py-0.5 rounded bg-elevated text-textSecondary border border-borderDark">
                      {eq.capacity}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Equipment Specification Dossier */}
        <div className="lg:col-span-5 bg-graphite/80 backdrop-blur-md rounded-2xl border border-borderDark p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-borderDark pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-glow tracking-wider">
                  Target Inspection Dossier
                </span>
                <h3 className="text-sm font-bold text-textPrimary">
                  {selectedEquipment ? selectedEquipment.name : 'No Equipment Selected'}
                </h3>
              </div>
              {selectedEquipment && (
                <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-glow">
                  {selectedEquipment.tag}
                </span>
              )}
            </div>

            {selectedEquipment ? (
              <div className="space-y-4 font-mono text-xs">
                <p className="text-textSecondary font-sans leading-relaxed text-xs">
                  {selectedEquipment.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                    <span className="text-[10px] text-textMuted uppercase block">Zone Facility</span>
                    <span className="font-bold text-textPrimary">{selectedEquipment.zoneId.replace('_', ' ')}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                    <span className="text-[10px] text-textMuted uppercase block">MOC (Material)</span>
                    <span className="font-bold text-textPrimary truncate block">{selectedEquipment.materialOfConstruction}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                    <span className="text-[10px] text-textMuted uppercase block">Rated Capacity</span>
                    <span className="font-bold text-cyan-glow">{selectedEquipment.capacity}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-midnight border border-borderDark">
                    <span className="text-[10px] text-textMuted uppercase block">Motor Rating</span>
                    <span className="font-bold text-amber-neon">{selectedEquipment.powerRating}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-midnight/80 border border-borderDark flex items-center justify-between">
                  <span className="text-textSecondary">Operational Status:</span>
                  <span className="text-biotech font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-biotech animate-pulse" />
                    OPERATIONAL (READY)
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-textMuted font-mono text-xs">
                <Boxes className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p>Click any 3D equipment or select from the registry to inspect engineering specifications.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-borderDark/60 flex items-center justify-between text-[11px] font-mono text-textMuted">
            <span>Coordinate: {selectedEquipment ? `[${selectedEquipment.position.join(', ')}]` : '[0, 0, 0]'}</span>
            <span className="text-cyan-glow">Precision Calibrated</span>
          </div>
        </div>
      </div>

      {/* Blender Export Guide Modal */}
      <Modal
        isOpen={isBlenderGuideOpen}
        onClose={() => setIsBlenderGuideOpen(false)}
        title="Blender 3D GLB Integration & Export Guide"
        subtitle="Standard Operating Procedure for Custom CAD / Plant Visuals"
        maxWidth="2xl"
      >
        <div className="space-y-4 text-xs font-mono text-textSecondary leading-relaxed">
          <p>
            You can load your own detailed CAD / Blender model into the Shell2Clear 3D viewer directly from your local filesystem without any paid cloud uploads.
          </p>

          <div className="p-3.5 rounded-xl bg-midnight border border-cyan-glow/30 space-y-2">
            <h4 className="text-sm font-bold text-cyan-glow">Blender Export Settings (glTF 2.0 / .glb):</h4>
            <ol className="list-decimal list-inside space-y-1.5 text-textPrimary">
              <li>In Blender, open your bioprocess plant scene.</li>
              <li>Press <strong>File → Export → glTF 2.0 (.glb/.gltf)</strong>.</li>
              <li>Under <strong>Format</strong>, select <strong>glTF Binary (.glb)</strong>.</li>
              <li>Under <strong>Transform</strong>, ensure <strong>+Y Up</strong> is checked.</li>
              <li>Under <strong>Geometry</strong>, check <strong>Apply Modifiers</strong> and <strong>Normals</strong>.</li>
              <li>Under <strong>Materials</strong>, select <strong>Export Materials</strong> (Principled BSDF recommended).</li>
              <li>Click <strong>Export glTF 2.0</strong> and save the file locally.</li>
            </ol>
          </div>

          <div className="p-3.5 rounded-xl bg-midnight border border-borderDark space-y-1">
            <h4 className="text-xs font-bold text-textPrimary uppercase">Loading into Shell2Clear:</h4>
            <p>
              Click the <Upload className="w-3.5 h-3.5 inline mx-1 text-cyan-glow" /> upload icon in the 3D viewport toolbar to choose your exported <code>.glb</code> file. The engine will instantly parse, auto-center, scale, and render it in real-time.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
