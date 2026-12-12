import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

export type CameraViewPreset = 'isometric' | 'top' | 'front' | 'zoneA' | 'zoneB' | 'zoneC' | 'zoneD' | 'zoneE' | 'zoneF';

interface CameraControlsProps {
  preset: CameraViewPreset | null;
  onPresetApplied: () => void;
}

export const CameraControls: React.FC<CameraControlsProps> = ({ preset, onPresetApplied }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const targetPosition = useRef<THREE.Vector3 | null>(null);
  const targetLookAt = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (!preset) return;

    switch (preset) {
      case 'isometric':
        targetPosition.current = new THREE.Vector3(26, 22, 26);
        targetLookAt.current = new THREE.Vector3(0, 2, 4);
        break;
      case 'top':
        targetPosition.current = new THREE.Vector3(0, 42, 4.1);
        targetLookAt.current = new THREE.Vector3(0, 0, 4);
        break;
      case 'front':
        targetPosition.current = new THREE.Vector3(0, 10, 34);
        targetLookAt.current = new THREE.Vector3(0, 2, 4);
        break;
      case 'zoneA':
        targetPosition.current = new THREE.Vector3(-17, 8, 16);
        targetLookAt.current = new THREE.Vector3(-17, 1.5, 6);
        break;
      case 'zoneB':
        targetPosition.current = new THREE.Vector3(-5, 9, 16);
        targetLookAt.current = new THREE.Vector3(-5, 2, 6);
        break;
      case 'zoneC':
        targetPosition.current = new THREE.Vector3(6, 9, 16);
        targetLookAt.current = new THREE.Vector3(6, 2, 6);
        break;
      case 'zoneD':
        targetPosition.current = new THREE.Vector3(17, 9, 16);
        targetLookAt.current = new THREE.Vector3(17, 2, 6);
        break;
      case 'zoneE':
        targetPosition.current = new THREE.Vector3(0, 4, -1);
        targetLookAt.current = new THREE.Vector3(0, 1, -6);
        break;
      case 'zoneF':
        targetPosition.current = new THREE.Vector3(2, 9, 23);
        targetLookAt.current = new THREE.Vector3(2, 2, 13);
        break;
    }
  }, [preset]);

  useFrame(() => {
    if (targetPosition.current && targetLookAt.current && controlsRef.current) {
      camera.position.lerp(targetPosition.current, 0.08);
      controlsRef.current.target.lerp(targetLookAt.current, 0.08);
      controlsRef.current.update();

      if (camera.position.distanceTo(targetPosition.current) < 0.2) {
        targetPosition.current = null;
        targetLookAt.current = null;
        onPresetApplied();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      minDistance={6}
      maxDistance={70}
      maxPolarAngle={Math.PI / 2 - 0.05} // Prevent going below floor
      enableDamping
      dampingFactor={0.06}
    />
  );
};
