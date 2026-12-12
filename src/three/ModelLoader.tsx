import React, { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

interface ModelLoaderProps {
  modelUrl: string | null;
  onLoaded?: () => void;
  onError?: (err: string) => void;
}

export const ModelLoader: React.FC<ModelLoaderProps> = ({ modelUrl, onLoaded, onError }) => {
  const [modelScene, setModelScene] = useState<THREE.Group | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (!modelUrl) {
      setModelScene(null);
      return;
    }

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        const scene = gltf.scene;

        // Auto-center and fit model to scene bounding box
        const box = new THREE.Box3().setFromObject(scene);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = maxDim > 0 ? 30 / maxDim : 1;
        scene.scale.setScalar(scale);

        scene.position.x = -center.x * scale;
        scene.position.y = -box.min.y * scale; // Sit on floor
        scene.position.z = -center.z * scale;

        // Enable shadows and enhance materials
        scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
          }
        });

        setModelScene(scene);
        if (onLoaded) onLoaded();
      },
      undefined,
      (error) => {
        console.error('Error loading custom GLB model:', error);
        if (onError) onError('Failed to parse 3D GLB/glTF file. Please verify export format.');
      }
    );

    return () => {
      setModelScene(null);
    };
  }, [modelUrl, camera, onLoaded, onError]);

  if (!modelScene) return null;

  return <primitive object={modelScene} />;
};
