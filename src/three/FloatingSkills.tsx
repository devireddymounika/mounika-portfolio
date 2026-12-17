import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface SkillNodeProps {
  position: [number, number, number];
  name: string;
  color: string;
  speed?: number;
}

function SkillBadge({ position, name, color, speed = 1.5 }: SkillNodeProps) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 3) * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.4}>
      <group
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Outer Glowing Border Box */}
        <RoundedBox
          args={[1.6, 0.65, 0.12]}
          radius={0.1}
          smoothness={4}
          scale={hovered ? [1.1, 1.1, 1.1] : [1, 1, 1]}
        >
          <meshStandardMaterial
            color="#0b1315"
            emissive={hovered ? color : "#0d3a33"}
            emissiveIntensity={hovered ? 0.9 : 0.4}
            roughness={0.2}
            metalness={0.7}
          />
        </RoundedBox>

        {/* Text Label */}
        <Text
          position={[0, 0, 0.08]}
          fontSize={0.18}
          color={hovered ? "#ffffff" : "#7dd3fc"}
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          {name}
        </Text>

        {/* Point Light when hovered */}
        {hovered && <pointLight position={[0, 0, 0.5]} color={color} intensity={10} distance={2} />}
      </group>
    </Float>
  );
}

export default function FloatingSkills() {
  const skillNodes: SkillNodeProps[] = [
    { position: [-4.2, 3.2, -2.2], name: "FLUTTER", color: "#02569B", speed: 1.4 },
    { position: [-2.6, 4.0, -2.6], name: "JAVA", color: "#F89820", speed: 1.8 },
    { position: [2.8, 3.8, -2.3], name: "SPRING BOOT", color: "#6DB33F", speed: 1.6 },
    { position: [4.6, 2.6, -1.8], name: "POSTGRESQL", color: "#336791", speed: 1.3 },
    { position: [-3.8, 1.8, -1.8], name: "REACT", color: "#61DAFB", speed: 1.5 },
    { position: [-2.2, 2.4, -2.8], name: "GIT", color: "#F05032", speed: 1.7 },
    { position: [2.2, 2.3, -2.7], name: "MYSQL", color: "#4479A1", speed: 1.9 },
    { position: [4.0, 1.3, -1.5], name: "DOCKER", color: "#2496ED", speed: 1.2 },
  ];

  return (
    <group>
      {skillNodes.map((skill, index) => (
        <SkillBadge key={index} {...skill} />
      ))}
    </group>
  );
}
