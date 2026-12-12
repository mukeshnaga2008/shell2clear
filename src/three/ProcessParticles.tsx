import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProcessParticlesProps {
  enabled: boolean;
  speedMultiplier: number;
  currentStageId: number;
}

interface ParticleFlowPath {
  name: string;
  color: string;
  points: [number, number, number][];
  activeStageRange: [number, number]; // stages where this flow is active
  particleCount: number;
}

export const ProcessParticles: React.FC<ProcessParticlesProps> = ({
  enabled,
  speedMultiplier,
  currentStageId,
}) => {
  const paths: ParticleFlowPath[] = useMemo(
    () => [
      // 1. Raw Shell Feedstock (Zone A) - Amber
      {
        name: 'Raw Shell Conveyance',
        color: '#FFBF69',
        points: [
          [-20, 1.6, 8],
          [-17, 1.4, 8],
          [-14, 1.6, 8],
          [-17, 2.0, 3],
          [-14, 1.5, 3],
        ],
        activeStageRange: [1, 3],
        particleCount: 24,
      },
      // 2. Deproteinized & Demineralized Chitin Slurry (Zone B) - Biotech Teal
      {
        name: 'Chitin Chemical Extraction',
        color: '#00D6B0',
        points: [
          [-14, 1.5, 3],
          [-5, 2.4, 8],
          [-2, 1.7, 8],
          [-8, 2.4, 3],
          [-2, 1.9, 3],
        ],
        activeStageRange: [4, 8],
        particleCount: 28,
      },
      // 3. Deacetylation & Chitosan Powder Pipeline (Zone C) - Electric Cyan
      {
        name: 'Chitosan Synthesis Transfer',
        color: '#32E6FF',
        points: [
          [-2, 1.9, 3],
          [3, 2.2, 8],
          [6, 2.7, 8],
          [9, 1.7, 8],
          [6, 2.4, 3],
          [9, 1.8, 3],
        ],
        activeStageRange: [9, 12],
        particleCount: 30,
      },
      // 4. Textile Wastewater Inflow to Flash Mix (Zone D) - Deep Violet
      {
        name: 'Raw Textile Effluent Stream',
        color: '#818CF8',
        points: [
          [14, 3.0, 8],
          [17, 1.6, 8],
          [20, 2.2, 8],
        ],
        activeStageRange: [13, 15],
        particleCount: 25,
      },
      // 5. Bio-Flocculated Clarification Stream (Zone D) - Emerald Clean Water
      {
        name: 'Polished Effluent Discharge',
        color: '#65FF9A',
        points: [
          [20, 2.2, 8],
          [14, 2.4, 3],
          [17, 2.7, 3],
          [20, 2.3, 3],
        ],
        activeStageRange: [15, 17],
        particleCount: 32,
      },
      // 6. Concentrated Textile Sludge & Residual Byproducts (Zone F) - Coral Rust
      {
        name: 'Sludge & Protein Residues',
        color: '#F87171',
        points: [
          [17, 1.2, 3],
          [10, 1.7, 13],
          [2, 2.3, 13],
          [-6, 2.5, 13],
        ],
        activeStageRange: [16, 18],
        particleCount: 22,
      },
    ],
    []
  );

  // Group of particle instances
  const particleGroupsRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);

  // Pre-generate spline curves for each path
  const curves = useMemo(() => {
    return paths.map((path) => {
      const vectors = path.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
      return new THREE.CatmullRomCurve3(vectors);
    });
  }, [paths]);

  useFrame((_, delta) => {
    if (!enabled) return;
    clockRef.current += delta * 0.25 * speedMultiplier;

    if (particleGroupsRef.current) {
      particleGroupsRef.current.children.forEach((group, pathIdx) => {
        const curve = curves[pathIdx];
        const count = paths[pathIdx].particleCount;

        group.children.forEach((mesh, pIdx) => {
          // Calculate parametric position t along curve (0 to 1)
          const baseT = (clockRef.current + pIdx / count) % 1;
          const pos = curve.getPointAt(baseT);
          mesh.position.copy(pos);
        });
      });
    }
  });

  if (!enabled) return null;

  return (
    <group ref={particleGroupsRef}>
      {paths.map((path, pathIdx) => {
        const isActive =
          currentStageId >= path.activeStageRange[0] &&
          currentStageId <= path.activeStageRange[1];

        // Also render continuous subtle pipeline tubes
        const curve = curves[pathIdx];
        const tubeGeom = new THREE.TubeGeometry(curve, 32, 0.05, 8, false);

        return (
          <group key={path.name}>
            {/* Physical conduit / pipe */}
            <mesh geometry={tubeGeom}>
              <meshStandardMaterial
                color="#1E293B"
                metalness={0.8}
                roughness={0.4}
                opacity={0.65}
                transparent
              />
            </mesh>

            {/* Moving particles group */}
            <group>
              {Array.from({ length: path.particleCount }).map((_, pIdx) => (
                <mesh key={pIdx}>
                  <sphereGeometry args={[isActive ? 0.12 : 0.08, 8, 8]} />
                  <meshBasicMaterial
                    color={path.color}
                    opacity={isActive ? 0.9 : 0.4}
                    transparent
                  />
                </mesh>
              ))}
            </group>
          </group>
        );
      })}
    </group>
  );
};
