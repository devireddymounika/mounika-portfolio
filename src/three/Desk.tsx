import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

export function Desk() {
  return (
    <group>
      {/* Desk Top */}
      <RoundedBox
        args={[6.5, 0.35, 2.6]}
        position={[0, -0.8, -1]}
        radius={0.08}
        smoothness={4}
      >
        <meshStandardMaterial color="#4a2c1d" roughness={0.4} metalness={0.1} />
      </RoundedBox>

      {/* Desk Legs */}
      {[-2.8, 2.8].map((x, i) => (
        <mesh key={i} position={[x, -1.6, -1]}>
          <boxGeometry args={[0.35, 1.3, 2.2]} />
          <meshStandardMaterial color="#1f1610" roughness={0.7} />
        </mesh>
      ))}

      {/* Backlit Mechanical Keyboard */}
      <group position={[0, -0.58, 0.05]}>
        <RoundedBox args={[1.9, 0.08, 0.6]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#0f172a" emissive="#0284c7" emissiveIntensity={0.2} />
        </RoundedBox>
        {/* RGB Underglow */}
        <pointLight position={[0, -0.05, 0]} color="#20d6ae" intensity={4} distance={1.2} />
      </group>

      {/* Mouse & Mousepad */}
      <group position={[1.4, -0.6, 0.05]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.01, 0.9]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.16, 24, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
      </group>

      {/* Developer Coffee Mug: "Good Code Good Day" */}
      <group position={[-1.6, -0.45, -0.1]}>
        <mesh>
          <cylinderGeometry args={[0.16, 0.14, 0.36, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} />
        </mesh>
        {/* Coffee Liquid inside */}
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.02, 24]} />
          <meshStandardMaterial color="#3d2314" roughness={0.9} />
        </mesh>
        {/* Mug Text */}
        <Text
          position={[0, 0, 0.165]}
          fontSize={0.05}
          color="#20d6ae"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          GOOD CODE{"\n"}GOOD DAY
        </Text>
      </group>

      {/* Modern Warm Desk Lamp */}
      <group position={[-2.4, -0.1, -1.6]}>
        {/* Lamp Base */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.08, 24]} />
          <meshStandardMaterial color="#334155" metalness={0.9} />
        </mesh>
        {/* Arm */}
        <mesh position={[0.2, 0.2, 0]} rotation={[0, 0, -0.4]}>
          <cylinderGeometry args={[0.03, 0.03, 1.2, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.8} />
        </mesh>
        {/* Shade */}
        <mesh position={[0.55, 0.65, 0]} rotation={[0, 0, 0.5]}>
          <coneGeometry args={[0.28, 0.35, 24]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        {/* Lamp Warm Glow Light */}
        <pointLight position={[0.65, 0.5, 0]} color="#f97316" intensity={15} distance={4} />
      </group>
    </group>
  );
}

export function Monitors() {
  const codeLinesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (codeLinesRef.current) {
      codeLinesRef.current.position.y = (state.clock.getElapsedTime() * 0.15) % 0.4;
    }
  });

  return (
    <group position={[0, 0.65, -1.1]}>
      {/* Main Center Curved Monitor */}
      <RoundedBox args={[4.2, 2.4, 0.18]} radius={0.08} smoothness={5}>
        <meshStandardMaterial color="#090d16" roughness={0.2} metalness={0.8} />
      </RoundedBox>

      {/* Main Screen Glass */}
      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[3.8, 2.05]} />
        <meshStandardMaterial
          color="#03161c"
          emissive="#064e3b"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Animated Code Syntax on Screen */}
      <group ref={codeLinesRef} position={[-1.6, 0.3, 0.11]}>
        <Text fontSize={0.09} color="#20d6ae" anchorX="left">
          {"const developer = {"}
        </Text>
        <Text position={[0.1, -0.15, 0]} fontSize={0.08} color="#38bdf8" anchorX="left">
          {"name: 'Mounika Devireddy',"}
        </Text>
        <Text position={[0.1, -0.3, 0]} fontSize={0.08} color="#fbbf24" anchorX="left">
          {"stack: ['Flutter', 'Spring Boot', 'PostgreSQL'],"}
        </Text>
        <Text position={[0.1, -0.45, 0]} fontSize={0.08} color="#4ade80" anchorX="left">
          {"status: 'Building innovative solutions...'"}
        </Text>
        <Text position={[0, -0.6, 0]} fontSize={0.09} color="#20d6ae" anchorX="left">
          {"};"}
        </Text>
      </group>

      {/* Monitor Stand Base & Column */}
      <mesh position={[0, -1.25, 0]}>
        <boxGeometry args={[0.3, 0.7, 0.3]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} />
      </mesh>
      <mesh position={[0, -1.58, 0]}>
        <boxGeometry args={[1.4, 0.08, 0.6]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} />
      </mesh>

      {/* Screen Back Glow */}
      <pointLight position={[0, 0, -0.3]} color="#20d6ae" intensity={12} distance={3} />
    </group>
  );
}

export function Chair() {
  return (
    <group position={[0, -0.3, 1.2]}>
      {/* Seat Cushion */}
      <RoundedBox args={[1.8, 0.28, 1.7]} position={[0, -0.9, 0]} radius={0.1}>
        <meshStandardMaterial color="#1f1610" roughness={0.8} />
      </RoundedBox>

      {/* Chair Backrest */}
      <RoundedBox args={[1.7, 2.1, 0.25]} position={[0, 0.2, 0.75]} radius={0.1}>
        <meshStandardMaterial color="#1f1610" roughness={0.8} />
      </RoundedBox>

      {/* Armrests */}
      {[-0.95, 0.95].map((x, i) => (
        <group key={i} position={[x, -0.3, 0]}>
          <boxGeometry args={[0.12, 0.6, 1.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </group>
      ))}
    </group>
  );
}
