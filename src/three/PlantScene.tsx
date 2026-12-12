import React, { Suspense, useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid, Html } from '@react-three/drei';
import * as THREE from 'three';
import { EquipmentProcedural } from './EquipmentProcedural';
import { ProcessParticles } from './ProcessParticles';
import { CameraControls, CameraViewPreset } from './CameraControls';
import { ModelLoader } from './ModelLoader';
import { FACILITY_EQUIPMENT, FACILITY_ZONES } from '../data/facilityEquipment';
import { ProcessStage, EquipmentItem } from '../types';
import {
  Eye,
  Layers,
  Upload,
  Maximize2,
  RotateCcw,
  Compass,
  FileCode,
  Tag,
  Zap,
} from 'lucide-react';

interface PlantSceneProps {
  currentStage: ProcessStage;
  selectedEquipmentId: string | null;
  onSelectEquipment: (id: string) => void;
  flowAnimationEnabled: boolean;
  speedMultiplier: number;
}

export const PlantScene: React.FC<PlantSceneProps> = ({
  currentStage,
  selectedEquipmentId,
  onSelectEquipment,
  flowAnimationEnabled,
  speedMultiplier,
}) => {
  const [showLabels, setShowLabels] = useState(true);
  const [activeZoneFilter, setActiveZoneFilter] = useState<string>('ALL');
  const [cameraPreset, setCameraPreset] = useState<CameraViewPreset | null>('isometric');
  const [customModelUrl, setCustomModelUrl] = useState<string | null>(null);
  const [customModelError, setCustomModelError] = useState<string | null>(null);
  const [isBlenderModalOpen, setIsBlenderModalOpen] = useState(false);

  // Filter equipment based on zone selection
  const filteredEquipment = useMemo(() => {
    if (activeZoneFilter === 'ALL') return FACILITY_EQUIPMENT;
    return FACILITY_EQUIPMENT.filter((eq) => eq.zoneId === activeZoneFilter);
  }, [activeZoneFilter]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.glb') && !file.name.endsWith('.gltf')) {
        setCustomModelError('Please select a valid .glb or .gltf 3D file.');
        return;
      }
      setCustomModelError(null);
      const url = URL.createObjectURL(file);
      setCustomModelUrl(url);
    }
  };

  return (
    <div className="relative w-full h-[620px] lg:h-[720px] bg-obsidian rounded-2xl overflow-hidden border border-borderDark corner-brackets shadow-2xl select-none">
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [26, 22, 26], fov: 42, near: 0.5, far: 200 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={['#070B12']} />
        <fog attach="fog" args={['#070B12', 35, 95]} />

        {/* Ambient & Directional Lighting */}
        <ambientLight intensity={0.65} color="#E2E8F0" />
        <directionalLight
          position={[25, 35, 20]}
          intensity={1.4}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={100}
          shadow-camera-left={-30}
          shadow-camera-right={30}
          shadow-camera-top={30}
          shadow-camera-bottom={-30}
          shadow-bias={-0.0001}
        />
        <pointLight position={[-15, 8, 5]} intensity={0.8} color="#FFBF69" distance={25} />
        <pointLight position={[-5, 8, 5]} intensity={0.8} color="#00D6B0" distance={25} />
        <pointLight position={[6, 8, 5]} intensity={0.8} color="#32E6FF" distance={25} />
        <pointLight position={[17, 8, 5]} intensity={0.8} color="#65FF9A" distance={25} />
        <pointLight position={[0, 4, -5]} intensity={0.6} color="#A78BFA" distance={15} />

        {/* Camera Preset Transitions & Orbit Controls */}
        <CameraControls
          preset={cameraPreset}
          onPresetApplied={() => setCameraPreset(null)}
        />

        <Suspense fallback={null}>
          {/* Custom Blender GLB Model (if loaded) */}
          {customModelUrl ? (
            <ModelLoader
              modelUrl={customModelUrl}
              onError={(err) => setCustomModelError(err)}
            />
          ) : (
            /* Procedural Facility Equipment */
            <group>
              {filteredEquipment.map((eq) => {
                const isSelected = eq.id === selectedEquipmentId;
                const isActiveInStage = currentStage.activeEquipment.includes(eq.id);

                return (
                  <EquipmentProcedural
                    key={eq.id}
                    equipment={eq}
                    isSelected={isSelected}
                    isActiveInStage={isActiveInStage}
                    onSelect={onSelectEquipment}
                    showLabels={showLabels}
                  />
                );
              })}

              {/* Animated Material Conduit Particle Flows */}
              <ProcessParticles
                enabled={flowAnimationEnabled}
                speedMultiplier={speedMultiplier}
                currentStageId={currentStage.id}
              />
            </group>
          )}

          {/* Industrial Floor Markings & Zone Boundaries */}
          <group position={[0, 0, 0]}>
            {/* Base Grid */}
            <Grid
              position={[0, 0.01, 0]}
              args={[64, 48]}
              cellSize={1.5}
              cellThickness={1.0}
              cellColor="#1E324A"
              sectionSize={6}
              sectionThickness={1.5}
              sectionColor="#32E6FF"
              fadeDistance={65}
              fadeStrength={1.2}
            />

            {/* Industrial Concrete Floor Slab */}
            <mesh position={[0, -0.05, 4]} receiveShadow>
              <boxGeometry args={[56, 0.1, 32]} />
              <meshStandardMaterial color="#0B1321" roughness={0.8} metalness={0.2} />
            </mesh>

            {/* Zone Perimeter Markings */}
            {/* Zone A: Shell Prep */}
            <mesh position={[-17, 0.02, 5.5]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[11, 10]} />
              <meshBasicMaterial color="#FFBF69" opacity={0.06} transparent />
            </mesh>
            {/* Zone B: Chitin Extraction */}
            <mesh position={[-5, 0.02, 5.5]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[11, 10]} />
              <meshBasicMaterial color="#00D6B0" opacity={0.06} transparent />
            </mesh>
            {/* Zone C: Chitosan Production */}
            <mesh position={[6, 0.02, 5.5]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[9, 10]} />
              <meshBasicMaterial color="#32E6FF" opacity={0.06} transparent />
            </mesh>
            {/* Zone D: Wastewater Treatment */}
            <mesh position={[17, 0.02, 5.5]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[11, 10]} />
              <meshBasicMaterial color="#65FF9A" opacity={0.06} transparent />
            </mesh>
            {/* Zone E: Lab & Analytics */}
            <mesh position={[-1, 0.02, -5.5]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[12, 6]} />
              <meshBasicMaterial color="#A78BFA" opacity={0.06} transparent />
            </mesh>
            {/* Zone F: Residuals */}
            <mesh position={[2, 0.02, 13]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[22, 5]} />
              <meshBasicMaterial color="#F87171" opacity={0.06} transparent />
            </mesh>
          </group>
        </Suspense>
      </Canvas>

      {/* Floating HUD Overlay — Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        {/* Plant Status Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-midnight/90 border border-cyan-glow/30 backdrop-blur-md pointer-events-auto shadow-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-glow animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[11px] font-mono font-bold text-textPrimary uppercase tracking-wider">
              {customModelUrl ? 'Blender GLB Active' : 'Procedural Plant Twin'}
            </span>
            <span className="text-[9px] font-mono text-cyan-glow">
              Active Stage: {currentStage.id}. {currentStage.name}
            </span>
          </div>
        </div>

        {/* View Camera Presets HUD */}
        <div className="hidden sm:flex items-center gap-1.5 p-1 bg-midnight/90 border border-borderDark rounded-xl backdrop-blur-md pointer-events-auto">
          <button
            onClick={() => setCameraPreset('isometric')}
            className="px-2.5 py-1 text-xs font-mono rounded-lg hover:bg-elevated text-textSecondary hover:text-white transition-colors"
            title="Isometric 3D View"
          >
            ISO
          </button>
          <button
            onClick={() => setCameraPreset('top')}
            className="px-2.5 py-1 text-xs font-mono rounded-lg hover:bg-elevated text-textSecondary hover:text-white transition-colors"
            title="Top-Down Plan View"
          >
            TOP
          </button>
          <button
            onClick={() => setCameraPreset('front')}
            className="px-2.5 py-1 text-xs font-mono rounded-lg hover:bg-elevated text-textSecondary hover:text-white transition-colors"
            title="Front Elevation View"
          >
            FRONT
          </button>
          <span className="w-px h-4 bg-borderDark" />
          <button
            onClick={() => setCameraPreset('zoneA')}
            className="px-2 py-1 text-[11px] font-mono rounded hover:bg-elevated text-amber-neon"
            title="Focus Zone A"
          >
            Z-A
          </button>
          <button
            onClick={() => setCameraPreset('zoneB')}
            className="px-2 py-1 text-[11px] font-mono rounded hover:bg-elevated text-biotech"
            title="Focus Zone B"
          >
            Z-B
          </button>
          <button
            onClick={() => setCameraPreset('zoneC')}
            className="px-2 py-1 text-[11px] font-mono rounded hover:bg-elevated text-cyan-glow"
            title="Focus Zone C"
          >
            Z-C
          </button>
          <button
            onClick={() => setCameraPreset('zoneD')}
            className="px-2 py-1 text-[11px] font-mono rounded hover:bg-elevated text-emerald-neon"
            title="Focus Zone D"
          >
            Z-D
          </button>
        </div>

        {/* Right HUD Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* 3D Tag Labels Toggle */}
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`p-2 rounded-xl border backdrop-blur-md transition-all ${
              showLabels
                ? 'bg-midnight text-cyan-glow border-cyan-glow/40 shadow-[0_0_12px_-2px_rgba(50,230,255,0.3)]'
                : 'bg-midnight/70 text-textMuted border-borderDark'
            }`}
            title="Toggle 3D Floating Equipment Labels"
          >
            <Tag className="w-4 h-4" />
          </button>

          {/* Blender GLB Guide & Upload Modal */}
          <label
            className="p-2 rounded-xl bg-midnight/90 hover:bg-elevated border border-borderDark hover:border-cyan-glow/40 text-textSecondary hover:text-cyan-glow transition-all cursor-pointer backdrop-blur-md"
            title="Load local Blender GLB file"
          >
            <Upload className="w-4 h-4" />
            <input
              type="file"
              accept=".glb,.gltf"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Reset Camera */}
          <button
            onClick={() => setCameraPreset('isometric')}
            className="p-2 rounded-xl bg-midnight/90 hover:bg-elevated border border-borderDark text-textSecondary hover:text-white transition-all backdrop-blur-md"
            title="Reset Camera View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Zone Filter Bar — Bottom */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        {/* Zone Selector Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-midnight/90 border border-borderDark rounded-xl backdrop-blur-md pointer-events-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveZoneFilter('ALL')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
              activeZoneFilter === 'ALL'
                ? 'bg-cyan-glow text-obsidian font-bold shadow-sm'
                : 'text-textSecondary hover:text-white'
            }`}
          >
            ALL ZONES (24 EQ)
          </button>
          {FACILITY_ZONES.map((zone) => (
            <button
              key={zone.id}
              onClick={() => {
                setActiveZoneFilter(zone.id);
                if (zone.id === 'ZONE_A') setCameraPreset('zoneA');
                else if (zone.id === 'ZONE_B') setCameraPreset('zoneB');
                else if (zone.id === 'ZONE_C') setCameraPreset('zoneC');
                else if (zone.id === 'ZONE_D') setCameraPreset('zoneD');
                else if (zone.id === 'ZONE_E') setCameraPreset('zoneE');
                else if (zone.id === 'ZONE_F') setCameraPreset('zoneF');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                activeZoneFilter === zone.id
                  ? 'bg-elevated text-textPrimary font-bold border border-cyan-glow/40'
                  : 'text-textMuted hover:text-textSecondary'
              }`}
            >
              {zone.code}
            </button>
          ))}
        </div>

        {/* Orbit Interaction Hint */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg bg-midnight/80 border border-borderDark text-[11px] font-mono text-textMuted pointer-events-auto">
          <Compass className="w-3.5 h-3.5 text-cyan-glow" />
          <span>Left Drag: Orbit • Right Drag: Pan • Scroll: Zoom</span>
        </div>
      </div>

      {/* Custom Model Error Notification */}
      {customModelError && (
        <div className="absolute top-16 left-4 right-4 p-3 bg-critical/20 border border-critical text-critical text-xs rounded-xl backdrop-blur-md">
          {customModelError}
        </div>
      )}
    </div>
  );
};
