import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export default function Terrarium({ position }: { position: [number, number, number] }) {
  const droneRef = useRef<THREE.Group>(null);
  const hologramRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (droneRef.current) {
      droneRef.current.position.y = Math.sin(t * 2) * 0.15;
      droneRef.current.rotation.y = t * 0.8;
    }
    if (hologramRef.current) {
      hologramRef.current.rotation.y = t * 0.4;
    }
  });

  return (
    <group position={position}>
      {/* Base Pedestal */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.4, 32]} />
        <meshStandardMaterial color="#0f1917" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Glowing Ring on Base */}
      <mesh position={[0, 0.41, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 0.85, 32]} />
        <meshBasicMaterial color="#20d6ae" side={THREE.DoubleSide} />
      </mesh>

      {/* Glass Terrarium Dome */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 1.3, 32]} />
        <meshPhysicalMaterial
          color="#00ffe1"
          transmission={0.9}
          opacity={0.8}
          transparent
          roughness={0.1}
          ior={1.4}
          thickness={0.5}
        />
      </mesh>

      {/* Soil Inside Dome */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.25, 32]} />
        <meshStandardMaterial color="#2d1c12" roughness={0.9} />
      </mesh>

      {/* Smart Rice Plant Sprouts */}
      <group position={[0, 0.7, 0]}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.05, 0.8, 12]} />
          <meshStandardMaterial color="#22c55e" emissive="#15803d" emissiveIntensity={0.2} />
        </mesh>
        
        {/* Leaf Blades */}
        <mesh position={[-0.15, 0.5, 0]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.05, 0.5, 0.01]} />
          <meshStandardMaterial color="#4ade80" />
        </mesh>

        <mesh position={[0.15, 0.55, 0.05]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.05, 0.6, 0.01]} />
          <meshStandardMaterial color="#34d399" />
        </mesh>

        <mesh position={[0, 0.65, -0.12]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.04, 0.55, 0.01]} />
          <meshStandardMaterial color="#20d6ae" />
        </mesh>
      </group>

      {/* Green Bio-Aura Light */}
      <pointLight position={[0, 1.2, 0]} color="#10b981" intensity={15} distance={3} />

      {/* Hovering Micro-Drone */}
      <group ref={droneRef} position={[0, 2.3, 0]}>
        {/* Drone Body */}
        <RoundedBox args={[0.4, 0.1, 0.4]} radius={0.03}>
          <meshStandardMaterial color="#1f2937" metalness={0.9} roughness={0.2} />
        </RoundedBox>

        {/* Drone Rotors */}
        {[-0.2, 0.2].map((x) =>
          [-0.2, 0.2].map((z) => (
            <group key={`${x}-${z}`} position={[x, 0.05, z]}>
              <mesh>
                <cylinderGeometry args={[0.08, 0.08, 0.02, 12]} />
                <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
              </mesh>
            </group>
          ))
        )}

        {/* Drone Scanner Beam Cone */}
        <mesh position={[0, -0.4, 0]}>
          <coneGeometry args={[0.35, 0.7, 16, 1, true]} />
          <meshBasicMaterial color="#20d6ae" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Hologram Floating Sphere (Smart Agriculture Data) */}
      <group ref={hologramRef} position={[0, 2.9, 0]}>
        <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
          <mesh>
            <icosahedronGeometry args={[0.25, 2]} />
            <meshStandardMaterial
              color="#00ffe1"
              wireframe
              emissive="#10b981"
              emissiveIntensity={0.8}
            />
          </mesh>
        </Float>
      </group>
    </group>
  );
}
