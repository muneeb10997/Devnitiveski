"use client";

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Node {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  connections: number[];
  size: number;
  category: 'core' | 'ai' | 'cloud' | 'data' | 'edge';
}

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
}

function DigitalUniverseScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const particlesRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments[]>([]);

  // Create intelligent network nodes
  const nodes = useMemo<Node[]>(() => {
    const nodeList: Node[] = [
      // Core hub - center
      {
        position: new THREE.Vector3(0, 0, 0),
        velocity: new THREE.Vector3(0, 0, 0),
        connections: [1, 2, 3, 4, 5],
        size: 0.3,
        category: 'core'
      },
      // AI nodes - upper region
      {
        position: new THREE.Vector3(-2, 2, -1),
        velocity: new THREE.Vector3(0.001, 0, 0),
        connections: [0, 2, 6],
        size: 0.18,
        category: 'ai'
      },
      {
        position: new THREE.Vector3(2, 2.5, 0),
        velocity: new THREE.Vector3(-0.001, 0, 0),
        connections: [0, 1, 7],
        size: 0.18,
        category: 'ai'
      },
      // Cloud nodes - left and right
      {
        position: new THREE.Vector3(-3, 0, 1),
        velocity: new THREE.Vector3(0, 0.001, 0),
        connections: [0, 4, 8],
        size: 0.16,
        category: 'cloud'
      },
      {
        position: new THREE.Vector3(3, -0.5, -0.5),
        velocity: new THREE.Vector3(0, -0.001, 0),
        connections: [0, 3, 9],
        size: 0.16,
        category: 'cloud'
      },
      // Data nodes - lower region
      {
        position: new THREE.Vector3(0, -2.5, 1),
        velocity: new THREE.Vector3(0.0008, 0, 0),
        connections: [0, 6, 10],
        size: 0.15,
        category: 'data'
      },
      // Edge nodes - outer ring
      {
        position: new THREE.Vector3(-2.5, 1, 2),
        velocity: new THREE.Vector3(-0.0005, 0.0005, 0),
        connections: [1, 5],
        size: 0.12,
        category: 'edge'
      },
      {
        position: new THREE.Vector3(2.5, 1.5, 1.5),
        velocity: new THREE.Vector3(0.0005, -0.0005, 0),
        connections: [2, 8],
        size: 0.12,
        category: 'edge'
      },
      {
        position: new THREE.Vector3(-2.8, -1, -1),
        velocity: new THREE.Vector3(0.0005, 0, 0.0005),
        connections: [3, 9],
        size: 0.12,
        category: 'edge'
      },
      {
        position: new THREE.Vector3(2.8, -1.5, -1.5),
        velocity: new THREE.Vector3(-0.0005, 0, -0.0005),
        connections: [4, 10],
        size: 0.12,
        category: 'edge'
      },
      {
        position: new THREE.Vector3(0, -2, -2),
        velocity: new THREE.Vector3(0, 0.0008, 0),
        connections: [5],
        size: 0.12,
        category: 'edge'
      }
    ];
    return nodeList;
  }, []);

  // Create glowing particles
  const particleSystem = useMemo(() => {
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Random position in sphere
      const radius = 4 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      // Color variation - electric blue to violet
      const colorMix = Math.random();
      colors[i * 3] = colorMix * 0.1 + (1 - colorMix) * 0.54; // R
      colors[i * 3 + 1] = colorMix * 0.72 + (1 - colorMix) * 0; // G
      colors[i * 3 + 2] = colorMix * 0.9 + (1 - colorMix) * 0.9; // B

      sizes[i] = Math.random() * 0.05 + 0.02;
    }

    return { positions, colors, sizes, count: particleCount };
  }, []);

  // Category colors
  const getCategoryColor = (category: string): string => {
    switch (category) {
      case 'core': return '#00b8e6';
      case 'ai': return '#a11aff';
      case 'cloud': return '#1ac9ff';
      case 'data': return '#00e6b8';
      case 'edge': return '#8b00e6';
      default: return '#00b8e6';
    }
  };

  const getCategoryEmissive = (category: string): number => {
    switch (category) {
      case 'core': return 1.2;
      case 'ai': return 0.8;
      case 'cloud': return 0.7;
      case 'data': return 0.6;
      case 'edge': return 0.5;
      default: return 0.5;
    }
  };

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const time = state.clock.elapsedTime;

    // Rotate entire universe with varied speeds
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x = Math.sin(time * 0.15) * 0.15;
      groupRef.current.rotation.z = Math.cos(time * 0.1) * 0.05;
    }

    // Animate nodes with organic motion
    nodes.forEach((node, index) => {
      if (nodesRef.current[index]) {
        // Apply velocity with slight acceleration
        const velocity = node.velocity.clone().multiplyScalar(1 + Math.sin(time + index) * 0.1);
        node.position.add(velocity);

        // Boundary check - keep within bounds with smooth bounce
        const maxDist = 3.5;
        if (node.position.length() > maxDist) {
          node.velocity.multiplyScalar(-0.95);
          node.position.normalize().multiplyScalar(maxDist);
        }

        // Add varied floating motion
        const floatSpeed = 0.3 + (index % 3) * 0.2;
        const floatAmount = 0.02 + (index % 2) * 0.01;
        const float = Math.sin(time * floatSpeed + index * 1.5) * floatAmount;
        nodesRef.current[index].position.copy(node.position);
        nodesRef.current[index].position.y += float;

        // Enhanced pulse effect with varied timing
        const pulseSpeed = 1.5 + (index % 4) * 0.5;
        const pulse = 1 + Math.sin(time * pulseSpeed + index * 0.7) * 0.15;
        nodesRef.current[index].scale.setScalar(pulse);
      }
    });

    // Animate particles with more dynamic movement
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < positions.length; i += 3) {
        // Rotate particles with varied speeds
        const x = positions[i];
        const y = positions[i + 1];
        const z = positions[i + 2];
        
        const radius = Math.sqrt(x * x + y * y + z * z);
        const particleSpeed = 0.03 + (i % 10) * 0.005;
        const theta = Math.atan2(y, x) + delta * particleSpeed;
        const phi = Math.acos(z / radius);
        
        // Add wave motion to particles
        const wave = Math.sin(time * 0.5 + i * 0.1) * 0.02;
        const newRadius = radius + wave;
        
        positions[i] = newRadius * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = newRadius * Math.sin(phi) * Math.sin(theta);
        positions[i + 2] = newRadius * Math.cos(phi);
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines between nodes */}
      {nodes.map((node, index) => 
        node.connections.map((connectedIndex) => {
          if (connectedIndex <= index) return null; // Avoid duplicate lines
          
          const start = node.position;
          const end = nodes[connectedIndex].position;
          const points = [start.clone(), end.clone()];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);

          return (
            <primitive
              key={`line-${index}-${connectedIndex}`}
              object={
                new THREE.Line(
                  geometry,
                  new THREE.LineBasicMaterial({
                    color: '#00b8e6',
                    opacity: 0.3,
                    transparent: true,
                    blending: THREE.AdditiveBlending
                  })
                )
              }
            />
          );
        })
      )}

      {/* Network nodes */}
      {nodes.map((node, index) => (
        <mesh
          key={`node-${index}`}
          position={node.position}
          ref={(el) => {
            if (el) nodesRef.current[index] = el;
          }}
        >
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshStandardMaterial
            color={getCategoryColor(node.category)}
            emissive={getCategoryColor(node.category)}
            emissiveIntensity={getCategoryEmissive(node.category)}
            transparent
            opacity={0.9}
          />
          
          {/* Outer glow ring for core and AI nodes */}
          {(node.category === 'core' || node.category === 'ai') && (
            <mesh>
              <ringGeometry args={[node.size * 1.3, node.size * 1.4, 32]} />
              <meshBasicMaterial
                color={getCategoryColor(node.category)}
                transparent
                opacity={0.4}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          )}
        </mesh>
      ))}

      {/* Particle field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleSystem.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleSystem.colors, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[particleSystem.sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          vertexColors
          transparent
          opacity={0.2}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ambient lighting effects */}
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#00b8e6" distance={8} />
      <pointLight position={[-3, 2, 0]} intensity={0.8} color="#a11aff" distance={5} />
      <pointLight position={[3, -2, 0]} intensity={0.8} color="#1ac9ff" distance={5} />
    </group>
  );
}

export function DigitalUniverse() {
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
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.3} />
        <DigitalUniverseScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
