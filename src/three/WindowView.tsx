import { useRef } from "react";
import * as THREE from "three";

export function WindowView({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Outer Window Frame */}
      <mesh>
        <boxGeometry args={[0.2, 5.5, 6.5]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>

      {/* Window Panes Glass */}
      <mesh position={[-0.05, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[6.2, 5.2]} />
        <meshPhysicalMaterial
          color="#0e7490"
          emissive="#064e3b"
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
          roughness={0.1}
          ior={1.3}
        />
      </mesh>

      {/* Outdoor Sunset Landscape Backplane (Glow & Sky gradient) */}
      <mesh position={[2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[16, 12]} />
        <meshBasicMaterial color="#1e1b4b" />
      </mesh>

      {/* Mountain silhouettes behind glass */}
      <mesh position={[1.8, -1.2, -1]} rotation={[0, -Math.PI / 2, 0]}>
        <coneGeometry args={[3.5, 3, 4]} />
        <meshBasicMaterial color="#0f172a" />
      </mesh>
      <mesh position={[1.8, -1.0, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <coneGeometry args={[4, 3.5, 4]} />
        <meshBasicMaterial color="#172554" />
      </mesh>

      {/* Sunset Glow Light */}
      <pointLight position={[1, 1, 0]} color="#f97316" intensity={18} distance={12} />
    </group>
  );
}

export function AmbientParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 75;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8 + 1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#20d6ae"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
