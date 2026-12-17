import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

export default function RobotBuddy({ position }: { position: [number, number, number] }) {
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 1.5) * 0.3;
      headRef.current.rotation.z = Math.sin(t * 0.8) * 0.05;
    }
  });

  return (
    <group position={position}>
      {/* Side Coffee Table Base */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.15, 32]} />
        <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.8} />
      </mesh>
      
      {/* Table Leg */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.1, 16]} />
        <meshStandardMaterial color="#374151" metalness={0.9} />
      </mesh>

      {/* Table Foot */}
      <mesh position={[0, -1.75, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.08, 32]} />
        <meshStandardMaterial color="#111827" metalness={0.8} />
      </mesh>

      {/* Cute Mini Robot */}
      <group position={[-0.3, -0.15, 0]}>
        {/* Body */}
        <RoundedBox args={[0.35, 0.35, 0.3]} radius={0.08} position={[0, 0, 0]}>
          <meshStandardMaterial color="#f3f4f6" roughness={0.2} metalness={0.3} />
        </RoundedBox>

        {/* Chest Screen Accent */}
        <mesh position={[0, 0, 0.16]}>
          <planeGeometry args={[0.22, 0.18]} />
          <meshBasicMaterial color="#0284c7" />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 0.3, 0]}>
          <RoundedBox args={[0.32, 0.26, 0.26]} radius={0.06}>
            <meshStandardMaterial color="#ffffff" roughness={0.1} />
          </RoundedBox>

          {/* Visor Screen */}
          <mesh position={[0, 0.02, 0.14]}>
            <planeGeometry args={[0.26, 0.16]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>

          {/* Glowing Eyes */}
          <mesh position={[-0.07, 0.02, 0.142]}>
            <circleGeometry args={[0.03, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          <mesh position={[0.07, 0.02, 0.142]}>
            <circleGeometry args={[0.03, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Cute Antenna */}
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.12, 8]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshBasicMaterial color="#20d6ae" />
          </mesh>
        </group>
      </group>

      {/* Glowing Sign Board: "Let's Build Together" */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
        <group position={[0.35, 0.1, 0]} rotation={[0, -0.3, 0]}>
          {/* Glass Sign Panel */}
          <RoundedBox args={[0.8, 0.55, 0.05]} radius={0.04}>
            <meshPhysicalMaterial
              color="#0f2924"
              emissive="#064e3b"
              emissiveIntensity={0.6}
              transparent
              opacity={0.85}
              roughness={0.1}
            />
          </RoundedBox>

          <Text
            position={[0, 0.1, 0.035]}
            fontSize={0.08}
            color="#20d6ae"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            Let's
          </Text>
          <Text
            position={[0, -0.02, 0.035]}
            fontSize={0.09}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            Build
          </Text>
          <Text
            position={[0, -0.14, 0.035]}
            fontSize={0.075}
            color="#38bdf8"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            Together ❤️
          </Text>
        </group>
      </Float>

      {/* Warm Ambient Glow Light */}
      <pointLight position={[0, 0.3, 0.2]} color="#20d6ae" intensity={8} distance={2.5} />
    </group>
  );
}
