import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { EquipmentItem } from '../types';

interface EquipmentProceduralProps {
  equipment: EquipmentItem;
  isSelected: boolean;
  isActiveInStage: boolean;
  onSelect: (id: string) => void;
  showLabels: boolean;
}

export const EquipmentProcedural: React.FC<EquipmentProceduralProps> = ({
  equipment,
  isSelected,
  isActiveInStage,
  onSelect,
  showLabels,
}) => {
  const [hovered, setHovered] = useState(false);
  const agitatorRef = useRef<THREE.Group>(null);

  // Rotate agitator / impeller if equipment is an active reactor or mixer
  useFrame((_, delta) => {
    if (agitatorRef.current && (isActiveInStage || hovered)) {
      agitatorRef.current.rotation.y += delta * 2.5;
    }
  });

  const { position, type, name, tag } = equipment;

  // Material colors based on status and selection
  const bodyColor = isSelected
    ? '#32E6FF'
    : isActiveInStage
    ? '#00D6B0'
    : hovered
    ? '#65FF9A'
    : '#7E91A5'; // Industrial Stainless Steel

  const emissiveColor = isSelected
    ? '#32E6FF'
    : isActiveInStage
    ? '#00D6B0'
    : hovered
    ? '#1E3A8A'
    : '#000000';

  const emissiveIntensity = isSelected ? 0.6 : isActiveInStage ? 0.5 : hovered ? 0.25 : 0;

  // Render specific 3D geometry depending on industrial equipment type
  const renderGeometry = () => {
    switch (type) {
      case 'reactor':
        return (
          <group>
            {/* Cylindrical Jacketed Vessel */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.1, 1.1, 2.4, 32]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.8}
                roughness={0.25}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>

            {/* Dished Ends (Top & Bottom heads) */}
            <mesh position={[0, 1.2, 0]}>
              <sphereGeometry args={[1.1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35]} />
              <meshStandardMaterial color={bodyColor} metalness={0.85} roughness={0.2} />
            </mesh>

            {/* Agitator Motor Assembly on Top */}
            <mesh position={[0, 1.7, 0]}>
              <cylinderGeometry args={[0.35, 0.4, 0.7, 16]} />
              <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.4} />
            </mesh>

            {/* Rotating Impeller Shaft (visible if animated) */}
            <group ref={agitatorRef} position={[0, 0, 0]}>
              <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.06, 0.06, 2.0, 8]} />
                <meshStandardMaterial color="#00D6B0" />
              </mesh>
              {/* Blades */}
              <mesh position={[0, -0.6, 0]} rotation={[0, 0, Math.PI / 6]}>
                <boxGeometry args={[1.5, 0.15, 0.05]} />
                <meshStandardMaterial color="#00D6B0" />
              </mesh>
            </group>

            {/* Support Legs */}
            {[-0.9, 0.9].map((x) =>
              [-0.9, 0.9].map((z) => (
                <mesh key={`${x}-${z}`} position={[x, -1.0, z]}>
                  <cylinderGeometry args={[0.08, 0.08, 1.2, 12]} />
                  <meshStandardMaterial color="#334155" metalness={0.7} />
                </mesh>
              ))
            )}

            {/* Sight Glass */}
            <mesh position={[1.12, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
              <meshStandardMaterial color="#32E6FF" opacity={0.7} transparent />
            </mesh>
          </group>
        );

      case 'tank':
        return (
          <group>
            {/* Storage Tank */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.3, 1.3, 2.6, 32]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.75}
                roughness={0.3}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Domed Roof */}
            <mesh position={[0, 1.3, 0]}>
              <coneGeometry args={[1.32, 0.5, 32]} />
              <meshStandardMaterial color="#475569" metalness={0.8} />
            </mesh>
            {/* Level Sight Gauge */}
            <mesh position={[1.32, 0, 0]}>
              <boxGeometry args={[0.06, 2.0, 0.08]} />
              <meshStandardMaterial color="#00D6B0" emissive="#00D6B0" emissiveIntensity={0.6} />
            </mesh>
          </group>
        );

      case 'conveyor':
        return (
          <group>
            {/* Inclined Bed */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, -0.15]} castShadow>
              <boxGeometry args={[3.2, 0.2, 1.0]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.6}
                roughness={0.4}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Side Guardrails */}
            <mesh position={[0, 0.2, 0.48]} rotation={[0, 0, -0.15]}>
              <boxGeometry args={[3.2, 0.25, 0.04]} />
              <meshStandardMaterial color="#38BDF8" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.2, -0.48]} rotation={[0, 0, -0.15]}>
              <boxGeometry args={[3.2, 0.25, 0.04]} />
              <meshStandardMaterial color="#38BDF8" metalness={0.8} />
            </mesh>
            {/* Rollers */}
            {[-1.2, 0, 1.2].map((x, i) => (
              <mesh key={i} position={[x, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.15, 0.98, 16]} />
                <meshStandardMaterial color="#0F172A" />
              </mesh>
            ))}
          </group>
        );

      case 'dryer':
        return (
          <group>
            {/* Horizontal Rotary Drum */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.9, 0.9, 3.2, 32]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.8}
                roughness={0.3}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Thermal Insulated Bands */}
            {[-1.1, 0, 1.1].map((x, i) => (
              <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.95, 0.95, 0.25, 32]} />
                <meshStandardMaterial color="#F59E0B" metalness={0.5} roughness={0.5} />
              </mesh>
            ))}
            {/* Exhaust Air Duct */}
            <mesh position={[1.4, 1.2, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 1.2, 16]} />
              <meshStandardMaterial color="#64748B" />
            </mesh>
          </group>
        );

      case 'mill':
        return (
          <group>
            {/* Pulverizer Casing */}
            <mesh position={[0, -0.2, 0]} castShadow>
              <boxGeometry args={[1.4, 1.4, 1.4]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.9}
                roughness={0.2}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Inverted Funnel Feed Chute */}
            <mesh position={[0, 0.8, 0]}>
              <coneGeometry args={[0.7, 0.8, 4]} />
              <meshStandardMaterial color="#475569" metalness={0.7} />
            </mesh>
            {/* Cyclone Separator Discharge */}
            <mesh position={[1.1, 0.2, 0]}>
              <cylinderGeometry args={[0.3, 0.15, 1.1, 16]} />
              <meshStandardMaterial color="#0EA5E9" />
            </mesh>
          </group>
        );

      case 'separator':
        return (
          <group>
            {/* Conical Clarifier Basin or Decanter */}
            <mesh position={[0, 0.4, 0]} castShadow>
              <cylinderGeometry args={[1.5, 1.5, 1.2, 32]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.7}
                roughness={0.3}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Bottom Sludge Cone */}
            <mesh position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[1.5, 1.0, 32]} />
              <meshStandardMaterial color="#334155" metalness={0.8} />
            </mesh>
            {/* Internal Clarification Liquid / Lamella Plates */}
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[1.45, 1.45, 0.2, 32]} />
              <meshStandardMaterial color="#00D6B0" opacity={0.65} transparent roughness={0.1} />
            </mesh>
          </group>
        );

      case 'hopper':
        return (
          <group>
            {/* Rectangular Feed Bin */}
            <mesh position={[0, 0.5, 0]} castShadow>
              <boxGeometry args={[1.6, 1.2, 1.6]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.75}
                roughness={0.3}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            {/* Bottom Pyramid Funnel */}
            <mesh position={[0, -0.4, 0]} rotation={[Math.PI, Math.PI / 4, 0]}>
              <coneGeometry args={[1.13, 0.7, 4]} />
              <meshStandardMaterial color="#475569" metalness={0.8} />
            </mesh>
          </group>
        );

      case 'meter':
        return (
          <group>
            {/* Lab Benchtop Analyzer */}
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[1.2, 0.6, 0.8]} />
              <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* Digital Display Screen */}
            <mesh position={[0, 0.15, 0.41]} rotation={[-0.2, 0, 0]}>
              <planeGeometry args={[0.7, 0.35]} />
              <meshStandardMaterial
                color="#00D6B0"
                emissive="#00D6B0"
                emissiveIntensity={0.8}
              />
            </mesh>
            {/* Optical Sensor Probe Arm */}
            <mesh position={[0.45, 0.3, -0.1]}>
              <cylinderGeometry args={[0.04, 0.04, 0.6, 12]} />
              <meshStandardMaterial color="#32E6FF" metalness={0.9} />
            </mesh>
          </group>
        );

      default:
        return (
          <mesh position={[0, 0, 0]} castShadow>
            <cylinderGeometry args={[1.0, 1.0, 2.0, 16]} />
            <meshStandardMaterial color={bodyColor} />
          </mesh>
        );
    }
  };

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(equipment.id);
      }}
      scale={hovered ? 1.06 : 1.0}
    >
      {renderGeometry()}

      {/* Equipment Selection Ring Beacon */}
      {isSelected && (
        <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.6, 1.75, 32]} />
          <meshBasicMaterial color="#32E6FF" side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Active Stage Pulsing Aura */}
      {isActiveInStage && (
        <mesh position={[0, 2.2, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#00D6B0" />
        </mesh>
      )}

      {/* Floating 3D Text Label */}
      {showLabels && (
        <Html position={[0, 2.6, 0]} center distanceFactor={28} zIndexRange={[100, 0]}>
          <div
            className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider whitespace-nowrap shadow-xl border pointer-events-none transition-all ${
              isSelected
                ? 'bg-midnight text-cyan-glow border-cyan-glow font-bold'
                : isActiveInStage
                ? 'bg-midnight text-biotech border-biotech font-semibold'
                : 'bg-graphite/90 text-textSecondary border-borderDark'
            }`}
          >
            {tag} • {name.length > 20 ? name.substring(0, 18) + '...' : name}
          </div>
        </Html>
      )}
    </group>
  );
};
