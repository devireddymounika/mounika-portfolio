import { RoundedBox, Text } from "@react-three/drei";

export default function TechBooks({ position }: { position: [number, number, number] }) {
  const books = [
    { title: "Flutter", color: "#02569B", spineColor: "#38bdf8", width: 1.1, thickness: 0.14, depth: 0.8 },
    { title: "Java", color: "#B07219", spineColor: "#fbbf24", width: 1.2, thickness: 0.16, depth: 0.85 },
    { title: "Spring Boot", color: "#2E7D32", spineColor: "#4ade80", width: 1.3, thickness: 0.15, depth: 0.9 },
    { title: "PostgreSQL", color: "#1565C0", spineColor: "#60a5fa", width: 1.35, thickness: 0.18, depth: 0.95 },
  ];

  let currentY = 0;

  return (
    <group position={position}>
      {books.map((book, idx) => {
        const posY = currentY + book.thickness / 2;
        currentY += book.thickness;
        const rotY = (idx % 2 === 0 ? 0.08 : -0.12) + idx * 0.05;

        return (
          <group key={idx} position={[0, posY, 0]} rotation={[0, rotY, 0]}>
            {/* Book Body */}
            <RoundedBox args={[book.width, book.thickness, book.depth]} radius={0.02}>
              <meshStandardMaterial color={book.color} roughness={0.4} metalness={0.2} />
            </RoundedBox>

            {/* Glowing Spine Label Strip */}
            <mesh position={[-book.width / 2 + 0.02, 0, 0]}>
              <boxGeometry args={[0.04, book.thickness - 0.02, book.depth - 0.04]} />
              <meshStandardMaterial
                color={book.spineColor}
                emissive={book.spineColor}
                emissiveIntensity={0.6}
              />
            </mesh>

            {/* Front Spine Title Text */}
            <Text
              position={[0, 0, book.depth / 2 + 0.005]}
              fontSize={0.08}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
            >
              {book.title}
            </Text>
          </group>
        );
      })}

      {/* Subtle Glow Under Stack */}
      <pointLight position={[0, 0.2, 0.5]} color="#20d6ae" intensity={5} distance={2} />
    </group>
  );
}
