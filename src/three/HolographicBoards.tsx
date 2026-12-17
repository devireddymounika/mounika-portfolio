import { useState, useMemo } from "react";
import { SKILLS, PROJECTS } from "../data/portfolioData";
import type { Skill, Project } from "../data/portfolioData";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import { getTechIconTexture } from "./techIconTextures";

const projectCanvasCache = new Map<string, THREE.CanvasTexture>();
const roundedRectGeometryCache = new Map<string, THREE.ExtrudeGeometry>();

function getRoundedRectGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const key = `${width.toFixed(4)}_${height.toFixed(4)}_${radius.toFixed(4)}_${depth.toFixed(4)}`;
  const cached = roundedRectGeometryCache.get(key);
  if (cached) return cached;

  const r = Math.min(radius, width / 2 - 0.001, height / 2 - 0.001);
  const x = -width / 2;
  const y = -height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 12,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();

  roundedRectGeometryCache.set(key, geom);
  return geom;
}

function getProjectCanvasTexture(imagePath: string, title: string): THREE.CanvasTexture {
  if (projectCanvasCache.has(imagePath)) {
    return projectCanvasCache.get(imagePath)!;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  projectCanvasCache.set(imagePath, tex);

  if (ctx) {
    // Initial sleek dark card placeholder with browser header
    ctx.fillStyle = "#0c1322";
    ctx.fillRect(0, 0, 1024, 512);

    // Browser top bar
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, 1024, 46);

    // Window control buttons
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(28, 23, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#eab308";
    ctx.beginPath();
    ctx.arc(52, 23, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(76, 23, 8, 0, Math.PI * 2);
    ctx.fill();

    // Title / URL bar in header
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(110, 9, 800, 28, 6);
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, 510, 23);

    tex.needsUpdate = true;

    // Load actual image and draw with object-fit: cover
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imagePath;
    img.onload = () => {
      const targetY = 46;
      const targetH = 512 - 46;
      const targetW = 1024;

      const imgRatio = img.width / img.height;
      const targetRatio = targetW / targetH;
      let sW: number, sH: number, sX: number, sY: number;

      if (imgRatio > targetRatio) {
        sH = img.height;
        sW = img.height * targetRatio;
        sX = (img.width - sW) / 2;
        sY = 0;
      } else {
        sW = img.width;
        sH = img.width / targetRatio;
        sX = 0;
        sY = (img.height - sH) / 2;
      }

      ctx.drawImage(img, sX, sY, sW, sH, 0, targetY, targetW, targetH);

      // Subtle bottom inner gradient vignette for depth
      const grad = ctx.createLinearGradient(0, 420, 0, 512);
      grad.addColorStop(0, "rgba(12, 19, 34, 0)");
      grad.addColorStop(1, "rgba(12, 19, 34, 0.45)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 420, 1024, 92);

      tex.needsUpdate = true;
    };
  }

  return tex;
}

function ProjectCardTexture({ imagePath, title }: { imagePath?: string; title: string }) {
  const texture = useMemo(() => {
    if (!imagePath) return null;
    return getProjectCanvasTexture(imagePath, title);
  }, [imagePath, title]);

  if (!texture) {
    return (
      <mesh position={[0, 0.48, 0.034]}>
        <planeGeometry args={[3.46, 1.28]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
    );
  }

  return (
    <group position={[0, 0.48, 0]}>
      {/* Outer subtle frame behind the screenshot */}
      <mesh position={[0, 0, 0.030]}>
        <boxGeometry args={[3.52, 1.34, 0.004]} />
        <meshBasicMaterial color="#334155" />
      </mesh>

      {/* Screenshot Preview Plane with CanvasTexture */}
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[3.46, 1.28]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ProjectPills({ tags, isCardHovered = false }: { tags: string[]; isCardHovered?: boolean }) {
  const { pills, fontSize, scale, pillH } = useMemo(() => {
    const visibleTags = tags.slice(0, 4);
    const maxRowWidth = 3.44;
    const startX = -1.72;
    const baseGap = 0.08;

    const rawWidths = visibleTags.map((tag) => Math.max(0.54, tag.length * 0.056 + 0.22));
    const rawTotalWidth =
      rawWidths.reduce((sum, w) => sum + w, 0) + Math.max(0, visibleTags.length - 1) * baseGap;
    const computedScale = rawTotalWidth > maxRowWidth ? maxRowWidth / rawTotalWidth : 1;
    const gap = baseGap * computedScale;

    const computedPills: { tag: string; pillW: number; posX: number }[] = [];
    let offsetX = startX;
    for (let idx = 0; idx < visibleTags.length; idx += 1) {
      const pillW = rawWidths[idx] * computedScale;
      computedPills.push({
        tag: visibleTags[idx],
        pillW,
        posX: offsetX + pillW / 2,
      });
      offsetX += pillW + gap;
    }

    return {
      pills: computedPills,
      fontSize: 0.085 * computedScale,
      scale: computedScale,
      pillH: 0.21,
    };
  }, [tags]);

  return (
    <group position={[0, -0.92, 0.038]}>
      {pills.map(({ tag, pillW, posX }, idx) => (
        <group key={idx} position={[posX, 0, 0]}>
          {/* Pill border rim behind the pill body */}
          <mesh
            position={[0, 0, 0]}
            geometry={getRoundedRectGeometry(pillW + 0.02, pillH + 0.02, 0.075, 0.008)}
          >
            <meshBasicMaterial color={isCardHovered ? "#475569" : "#334155"} />
          </mesh>
          {/* Pill body */}
          <mesh
            position={[0, 0, 0.005]}
            geometry={getRoundedRectGeometry(pillW, pillH, 0.065, 0.012)}
          >
            <meshStandardMaterial
              color={isCardHovered ? "#24344d" : "#1e293b"}
              roughness={0.4}
            />
          </mesh>
          <Text
            position={[0, 0, 0.015]}
            fontSize={fontSize}
            maxWidth={pillW - 0.08 * scale}
            color={isCardHovered ? "#f1f5f9" : "#cbd5e1"}
            anchorX="center"
            anchorY="middle"
            fontWeight="600"
          >
            {tag}
          </Text>
        </group>
      ))}
    </group>
  );
}

export function HolographicSkillsBoard({
  onOpenSkillModal,
  position = [14.5, 3.2, 2.0],
  rotation = [0, -Math.PI / 2, 0],
}: {
  onOpenSkillModal: () => void;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <group position={position} rotation={rotation}>
      {/* Overhead Gallery Wall Spotlight */}
      <pointLight position={[0, 4.2, 1.2]} color="#ffffff" intensity={2.2} distance={9} decay={2} />

      {/* Clean Architectural Side Wall Panel matching #f5efe6 */}
      <RoundedBox args={[9.6, 7.8, 0.08]} radius={0.16}>
        <meshStandardMaterial color="#f5efe6" roughness={0.65} metalness={0.02} />
      </RoundedBox>

      {/* Subtle Outer Frame Accent */}
      <mesh position={[0, 0, 0.042]}>
        <boxGeometry args={[9.68, 7.88, 0.01]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
      </mesh>

      {/* Title Header */}
      <Text position={[-4.2, 3.25, 0.06]} fontSize={0.50} color="#0f172a" anchorX="left" fontWeight="900">
        Skills
      </Text>
      <Text position={[-4.2, 2.78, 0.06]} fontSize={0.21} color="#475569" anchorX="left" fontWeight="600">
        Technologies I work with
      </Text>

      {/* 4x4 Skills Grid (16 Tiles matching Image 1) */}
      <group position={[0, -0.05, 0.07]}>
        {SKILLS.slice(0, 16).map((skill: Skill, idx: number) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const posX = -3.15 + col * 2.1;
          const posY = 2.02 - row * 1.62;
          const isHovered = hoveredSkill === skill.name;

          return (
            <group
              key={skill.name}
              position={[posX, posY, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredSkill(skill.name);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredSkill(null);
                document.body.style.cursor = "auto";
              }}
              onClick={onOpenSkillModal}
            >
              <group scale={isHovered ? [1.06, 1.06, 1.06] : [1, 1, 1]}>
                {/* Squircle Border Rim (behind squircle body) */}
                <mesh
                  position={[0, 0, 0]}
                  geometry={getRoundedRectGeometry(1.12, 1.12, 0.22, 0.02)}
                >
                  <meshStandardMaterial
                    color={isHovered ? "#38bdf8" : "#1e293b"}
                    emissive={isHovered ? "#0ea5e9" : "#000000"}
                    emissiveIntensity={isHovered ? 0.35 : 0}
                    roughness={0.35}
                  />
                </mesh>

                {/* Dark Squircle App Container */}
                <mesh
                  position={[0, 0, 0.012]}
                  geometry={getRoundedRectGeometry(1.06, 1.06, 0.20, 0.03)}
                >
                  <meshStandardMaterial
                    color={isHovered ? "#162238" : "#0c1322"}
                    roughness={0.25}
                    metalness={0.1}
                  />
                </mesh>

                {/* Official Brand Logo Icon in Center */}
                <mesh position={[0, 0, 0.032]}>
                  <planeGeometry args={[0.72, 0.72]} />
                  <meshBasicMaterial map={getTechIconTexture(skill.name)} transparent />
                </mesh>
              </group>

              {/* Text Label Below Squircle */}
              <Text
                position={[0, -0.72, 0.032]}
                fontSize={0.15}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                fontWeight="bold"
                maxWidth={1.9}
              >
                {skill.name}
              </Text>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function HolographicProjectsBoard({
  onOpenProject,
  position = [-14.5, 3.2, 2.0],
  rotation = [0, Math.PI / 2, 0],
}: {
  onOpenProject: (project: Project) => void;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group position={position} rotation={rotation}>
      {/* Overhead Gallery Wall Spotlight */}
      <pointLight position={[0, 4.2, 1.2]} color="#ffffff" intensity={2.2} distance={9} decay={2} />

      {/* Clean Architectural Side Wall Panel matching #f5efe6 */}
      <RoundedBox args={[13.6, 7.8, 0.08]} radius={0.16}>
        <meshStandardMaterial color="#f5efe6" roughness={0.65} metalness={0.02} />
      </RoundedBox>

      {/* Subtle Outer Frame Accent */}
      <mesh position={[0, 0, 0.042]}>
        <boxGeometry args={[13.68, 7.88, 0.01]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
      </mesh>

      {/* Header */}
      <Text position={[-6.2, 3.25, 0.06]} fontSize={0.48} color="#0f172a" anchorX="left" fontWeight="900">
        Featured Projects
      </Text>
      <Text position={[-6.2, 2.78, 0.06]} fontSize={0.21} color="#475569" anchorX="left" fontWeight="600">
        Real solutions. Real impact.
      </Text>

      {/* 3x2 Grid of 6 Cards Matching Image 1 */}
      <group position={[0, -0.2, 0.07]}>
        {PROJECTS.map((proj: Project, idx: number) => {
          const row = Math.floor(idx / 3);
          const col = idx % 3;
          const posX = row === 0 ? -4.1 + col * 4.1 : (col === 0 ? -2.05 : 2.05);
          const posY = 1.15 - row * 2.85;
          const isHovered = hoveredId === proj.id;

          return (
            <group
              key={proj.id}
              position={[posX, posY, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(proj.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = "auto";
              }}
              onClick={() => onOpenProject(proj)}
            >
              <group scale={isHovered ? [1.025, 1.025, 1.025] : [1, 1, 1]}>
                {/* Card Outer Border Rim (placed behind card body so it only outlines the edge) */}
                <mesh
                  position={[0, 0, 0]}
                  geometry={getRoundedRectGeometry(3.91, 2.68, 0.16, 0.02)}
                >
                  <meshStandardMaterial
                    color={isHovered ? "#38bdf8" : "#334155"}
                    emissive={isHovered ? "#0ea5e9" : "#000000"}
                    emissiveIntensity={isHovered ? 0.35 : 0}
                    roughness={0.35}
                    metalness={0.1}
                  />
                </mesh>

                {/* Card Container */}
                <mesh
                  position={[0, 0, 0.012]}
                  geometry={getRoundedRectGeometry(3.85, 2.62, 0.14, 0.03)}
                >
                  <meshStandardMaterial
                    color={isHovered ? "#162238" : "#0f172a"}
                    roughness={0.35}
                    metalness={0.1}
                  />
                </mesh>

                {/* Top Image Preview with clean border */}
                <ProjectCardTexture imagePath={proj.image} title={proj.title} />

                {/* Project Title */}
                <Text
                  position={[-1.72, -0.32, 0.038]}
                  fontSize={0.165}
                  color="#ffffff"
                  anchorX="left"
                  anchorY="middle"
                  fontWeight="bold"
                  maxWidth={3.45}
                >
                  {proj.title}
                </Text>

                {/* Project Description (Crisp 2-line summary) */}
                <Text
                  position={[-1.72, -0.58, 0.038]}
                  fontSize={0.115}
                  color={isHovered ? "#e2e8f0" : "#94a3b8"}
                  anchorX="left"
                  anchorY="middle"
                  maxWidth={3.45}
                  lineHeight={1.25}
                >
                  {proj.subtitle}
                </Text>

                {/* Tech Stack Pills Row */}
                <ProjectPills tags={proj.techStack} isCardHovered={isHovered} />
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
}
