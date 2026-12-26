"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CoreGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
    if (linesRef.current) {
      linesRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      linesRef.current.rotation.y = -state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <group>
      {/* Core sphere with wireframe */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#00b8e6"
          wireframe
          emissive="#00b8e6"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Outer rings */}
      <lineSegments ref={linesRef}>
        <edgesGeometry args={[new THREE.TorusGeometry(2.5, 0.05, 16, 50)]} />
        <lineBasicMaterial color="#8b00e6" />
      </lineSegments>

      {/* Additional ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.03, 16, 50]} />
        <meshStandardMaterial
          color="#00b8e6"
          emissive="#00b8e6"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

export function TechCore() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <CoreGeometry />
      </Canvas>
    </div>
  );
}
