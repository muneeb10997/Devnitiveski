"use client";

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DataPulse {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
}

function AINetwork({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.Mesh[]>([]);
  
  // Core + 4 service nodes
  const nodes = useMemo(() => {
    return [
      { position: [0, 0, 0], label: 'AI Core', size: 0.4, color: '#00b8e6' },
      { position: [2.5, 1.5, 0], label: 'Software', size: 0.25, color: '#00b8e6' },
      { position: [-2.5, 1.5, 0], label: 'AI', size: 0.25, color: '#8b00e6' },
      { position: [2.5, -1.5, 0], label: 'Automation', size: 0.25, color: '#00b8e6' },
      { position: [-2.5, -1.5, 0], label: 'Cloud', size: 0.25, color: '#8b00e6' },
    ];
  }, []);

  // Create connection lines
  const connections = useMemo(() => {
    const lines = [];
    // Connect core (0) to all other nodes (1-4)
    for (let i = 1; i < nodes.length; i++) {
      lines.push({ from: 0, to: i });
    }
    return lines;
  }, [nodes]);

  // Data pulses traveling along connections
  const pulses = useMemo<DataPulse[]>(() => {
    return connections.map((_, index) => ({
      fromIndex: 0,
      toIndex: index + 1,
      progress: Math.random(),
      speed: 0.3 + Math.random() * 0.2,
    }));
  }, [connections]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    // Gentle rotation of entire network
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }

    // Animate data pulses
    pulses.forEach((pulse, index) => {
      pulse.progress += delta * pulse.speed;
      if (pulse.progress > 1) {
        pulse.progress = 0;
      }

      if (pulsesRef.current[index]) {
        const from = new THREE.Vector3(...nodes[pulse.fromIndex].position as [number, number, number]);
        const to = new THREE.Vector3(...nodes[pulse.toIndex].position as [number, number, number]);
        const position = from.lerp(to, pulse.progress);
        pulsesRef.current[index].position.copy(position);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Connection Lines */}
      {connections.map((connection, index) => {
        const from = nodes[connection.from].position;
        const to = nodes[connection.to].position;
        const points = [
          new THREE.Vector3(from[0], from[1], from[2]),
          new THREE.Vector3(to[0], to[1], to[2]),
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <primitive key={`line-${index}`} object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: '#00b8e6', opacity: 0.4, transparent: true }))} />
        );
      })}

      {/* Nodes */}
      {nodes.map((node, index) => (
        <mesh key={`node-${index}`} position={node.position as [number, number, number]}>
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={index === 0 ? 1.0 : 0.5}
          />
          {/* Outer glow ring for core */}
          {index === 0 && (
            <mesh>
              <ringGeometry args={[0.5, 0.55, 32]} />
              <meshBasicMaterial
                color="#00b8e6"
                transparent
                opacity={0.6}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
        </mesh>
      ))}

      {/* Data Pulses - hidden if reduced motion */}
      {!reducedMotion && pulses.map((pulse, index) => (
        <mesh
          key={`pulse-${index}`}
          ref={(el) => {
            if (el) pulsesRef.current[index] = el;
          }}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

export function AINetworkCore() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, 5]} intensity={0.4} />
        <AINetwork reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
