import { useMemo, useRef } from "react";
import { RoundedBox, Text, MeshReflectorMaterial, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CODING_BOOKS_CONFIG = [
  {
    "title": "JAVA 21",
    "category": "BACKEND",
    "bg": "#c2410c",
    "text": "#ffffff",
    "accent": "#fde047"
  },
  {
    "title": "SPRING BOOT 3",
    "category": "FRAMEWORK",
    "bg": "#15803d",
    "text": "#ffffff",
    "accent": "#86efac"
  },
  {
    "title": "FLUTTER & DART",
    "category": "MOBILE",
    "bg": "#0284c7",
    "text": "#ffffff",
    "accent": "#38bdf8"
  },
  {
    "title": "REACT & NEXT.JS",
    "category": "FRONTEND",
    "bg": "#0f172a",
    "text": "#38bdf8",
    "accent": "#60a5fa"
  },
  {
    "title": "TYPESCRIPT 5",
    "category": "LANGUAGE",
    "bg": "#1e3a8a",
    "text": "#ffffff",
    "accent": "#93c5fd"
  },
  {
    "title": "PYTHON 3.12",
    "category": "PROGRAMMING",
    "bg": "#1e40af",
    "text": "#fde047",
    "accent": "#facc15"
  },
  {
    "title": "JAVASCRIPT ES6+",
    "category": "WEB DEV",
    "bg": "#854d0e",
    "text": "#fef08a",
    "accent": "#eab308"
  },
  {
    "title": "DOCKER CONTAINERS",
    "category": "DEVOPS",
    "bg": "#0369a1",
    "text": "#ffffff",
    "accent": "#7dd3fc"
  },
  {
    "title": "KUBERNETES",
    "category": "CLOUD",
    "bg": "#1d4ed8",
    "text": "#ffffff",
    "accent": "#93c5fd"
  },
  {
    "title": "POSTGRESQL & SQL",
    "category": "DATABASE",
    "bg": "#334155",
    "text": "#ffffff",
    "accent": "#94a3b8"
  },
  {
    "title": "NODE.JS BACKEND",
    "category": "RUNTIME",
    "bg": "#166534",
    "text": "#ffffff",
    "accent": "#4ade80"
  },
  {
    "title": "GIT & GITHUB PRO",
    "category": "DEV TOOLS",
    "bg": "#c2410c",
    "text": "#ffffff",
    "accent": "#fdba74"
  },
  {
    "title": "C++ 20 MODERN",
    "category": "SYSTEMS",
    "bg": "#1e3a8a",
    "text": "#ffffff",
    "accent": "#60a5fa"
  },
  {
    "title": "RUST IN ACTION",
    "category": "SYSTEMS",
    "bg": "#9a3412",
    "text": "#ffffff",
    "accent": "#fed7aa"
  },
  {
    "title": "GO PROGRAMMING",
    "category": "BACKEND",
    "bg": "#0e7490",
    "text": "#ffffff",
    "accent": "#67e8f9"
  },
  {
    "title": "KOTLIN FOR ANDROID",
    "category": "MOBILE",
    "bg": "#7e22ce",
    "text": "#ffffff",
    "accent": "#d8b4fe"
  },
  {
    "title": "SWIFT & SWIFTUI",
    "category": "IOS DEV",
    "bg": "#c2410c",
    "text": "#ffffff",
    "accent": "#fbcfe8"
  },
  {
    "title": "HTML5 & MODERN CSS",
    "category": "FRONTEND",
    "bg": "#b45309",
    "text": "#ffffff",
    "accent": "#fde68a"
  },
  {
    "title": "TAILWIND CSS 3",
    "category": "STYLING",
    "bg": "#0891b2",
    "text": "#ffffff",
    "accent": "#a5f3fc"
  },
  {
    "title": "MONGODB NO-SQL",
    "category": "DATABASE",
    "bg": "#14532d",
    "text": "#86efac",
    "accent": "#22c55e"
  },
  {
    "title": "REDIS IN-MEMORY",
    "category": "CACHING",
    "bg": "#991b1b",
    "text": "#ffffff",
    "accent": "#fca5a5"
  },
  {
    "title": "AWS CLOUD ARCH",
    "category": "CLOUD",
    "bg": "#1e293b",
    "text": "#f59e0b",
    "accent": "#fbbf24"
  },
  {
    "title": "LINUX & BASH CLI",
    "category": "OS & SHELL",
    "bg": "#0f172a",
    "text": "#fde047",
    "accent": "#cbd5e1"
  },
  {
    "title": "GRAPHQL APIS",
    "category": "NETWORKING",
    "bg": "#be185d",
    "text": "#ffffff",
    "accent": "#f472b6"
  },
  {
    "title": "RESTFUL APIS",
    "category": "BACKEND",
    "bg": "#4338ca",
    "text": "#ffffff",
    "accent": "#a5b4fc"
  },
  {
    "title": "MICROSERVICES ARCH",
    "category": "SYSTEMS",
    "bg": "#6b21a8",
    "text": "#ffffff",
    "accent": "#e9d5ff"
  },
  {
    "title": "SYSTEM DESIGN",
    "category": "ARCHITECTURE",
    "bg": "#881337",
    "text": "#ffffff",
    "accent": "#fda4af"
  },
  {
    "title": "CLEAN CODE",
    "category": "BEST PRACTICES",
    "bg": "#065f46",
    "text": "#ffffff",
    "accent": "#a7f3d0"
  },
  {
    "title": "DESIGN PATTERNS",
    "category": "OOP",
    "bg": "#1e40af",
    "text": "#ffffff",
    "accent": "#fde047"
  },
  {
    "title": "DATA STRUCTURES",
    "category": "CS CORE",
    "bg": "#581c87",
    "text": "#ffffff",
    "accent": "#c084fc"
  },
  {
    "title": "ALGORITHMS GUIDE",
    "category": "CS CORE",
    "bg": "#0f766e",
    "text": "#ffffff",
    "accent": "#2dd4bf"
  },
  {
    "title": "SPRING SECURITY",
    "category": "AUTH & JWT",
    "bg": "#166534",
    "text": "#ffffff",
    "accent": "#86efac"
  },
  {
    "title": "APACHE KAFKA",
    "category": "STREAMING",
    "bg": "#1e293b",
    "text": "#38bdf8",
    "accent": "#cbd5e1"
  },
  {
    "title": "ANDROID JETPACK",
    "category": "MOBILE",
    "bg": "#15803d",
    "text": "#ffffff",
    "accent": "#a7f3d0"
  },
  {
    "title": "PRAGMATIC CODER",
    "category": "CAREER",
    "bg": "#78350f",
    "text": "#ffffff",
    "accent": "#fde68a"
  },
  {
    "title": "CI/CD PIPELINES",
    "category": "DEVOPS",
    "bg": "#1e3a8a",
    "text": "#38bdf8",
    "accent": "#93c5fd"
  },
  {
    "title": "MACHINE LEARNING",
    "category": "AI & DATA",
    "bg": "#4c1d95",
    "text": "#ffffff",
    "accent": "#fde047"
  },
  {
    "title": "FULL STACK ROADMAP",
    "category": "REFERENCE",
    "bg": "#701a75",
    "text": "#ffffff",
    "accent": "#f5d0fe"
  },
  {
    "title": "API SECURITY & OAUTH",
    "category": "SECURITY",
    "bg": "#312e81",
    "text": "#ffffff",
    "accent": "#818cf8"
  },
  {
    "title": "REFACTORING CODE",
    "category": "CLEAN DEV",
    "bg": "#9f1239",
    "text": "#ffffff",
    "accent": "#fecdd3"
  },
  {
    "title": "CLEAN ARCHITECTURE",
    "category": "ENGINEERING",
    "bg": "#047857",
    "text": "#ffffff",
    "accent": "#6ee7b7"
  },
  {
    "title": "SPRING CLOUD",
    "category": "DISTRIBUTED",
    "bg": "#15803d",
    "text": "#ffffff",
    "accent": "#bbf7d0"
  },
  {
    "title": "CYBER DEFENSE",
    "category": "SECURITY",
    "bg": "#1e1b4b",
    "text": "#38bdf8",
    "accent": "#f43f5e"
  },
  {
    "title": "CLOUD NATIVE DEV",
    "category": "INFRA",
    "bg": "#0369a1",
    "text": "#ffffff",
    "accent": "#bae6fd"
  },
  {
    "title": "HIGH PERFORMANCE",
    "category": "OPTIMIZE",
    "bg": "#c2410c",
    "text": "#ffffff",
    "accent": "#ffedd5"
  },
  {
    "title": "TEST DRIVEN DEV",
    "category": "TESTING",
    "bg": "#047857",
    "text": "#ffffff",
    "accent": "#a7f3d0"
  },
  {
    "title": "VUE & ANGULAR",
    "category": "FRONTEND",
    "bg": "#0d9488",
    "text": "#ffffff",
    "accent": "#5eead4"
  },
  {
    "title": "CONTAINER SECURITY",
    "category": "DEVSECOPS",
    "bg": "#334155",
    "text": "#fde047",
    "accent": "#94a3b8"
  },
  {
    "title": "ALGORITHM LAB",
    "category": "COMPETITIVE",
    "bg": "#6b21a8",
    "text": "#ffffff",
    "accent": "#f43f5e"
  },
  {
    "title": "DEVELOPER HANDBOOK",
    "category": "GUIDE",
    "bg": "#1e293b",
    "text": "#ffffff",
    "accent": "#fde047"
  }
];

function createSpineTexture(
  title: string,
  category: string,
  bgColor: string,
  textColor: string = "#ffffff",
  accentColor: string = "#fde047",
  isHorizontal: boolean = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  if (isHorizontal) {
    canvas.width = 1024;
    canvas.height = 256;
  } else {
    canvas.width = 256;
    canvas.height = 1024;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background base color
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!isHorizontal) {
    // Vertical book spine
    // Realistic spine curvature edge shading
    const spineShading = ctx.createLinearGradient(0, 0, canvas.width, 0);
    spineShading.addColorStop(0.0, "rgba(0, 0, 0, 0.45)");
    spineShading.addColorStop(0.12, "rgba(0, 0, 0, 0.05)");
    spineShading.addColorStop(0.5, "rgba(255, 255, 255, 0.15)");
    spineShading.addColorStop(0.88, "rgba(0, 0, 0, 0.05)");
    spineShading.addColorStop(1.0, "rgba(0, 0, 0, 0.45)");
    ctx.fillStyle = spineShading;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top decorative foil lines
    ctx.fillStyle = accentColor;
    ctx.fillRect(20, 35, canvas.width - 40, 8);
    ctx.fillRect(20, 50, canvas.width - 40, 3);

    // Category / Domain header badge
    ctx.font = "bold 22px monospace";
    ctx.fillStyle = accentColor;
    ctx.textAlign = "center";
    ctx.fillText(category, canvas.width / 2, 90);

    // Main title (rotated 90 degrees vertically along the spine)
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.font = "900 62px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    ctx.fillText(title, 0, 0);
    ctx.restore();

    // Bottom decorative foil lines
    ctx.fillStyle = accentColor;
    ctx.fillRect(20, canvas.height - 95, canvas.width - 40, 3);
    ctx.fillRect(20, canvas.height - 85, canvas.width - 40, 8);

    // Publisher logo imprint
    ctx.font = "bold 26px monospace";
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.fillText("DEV REFERENCE", canvas.width / 2, canvas.height - 35);
  } else {
    // Horizontal book spine (stacked book)
    const spineShading = ctx.createLinearGradient(0, 0, 0, canvas.height);
    spineShading.addColorStop(0.0, "rgba(0, 0, 0, 0.45)");
    spineShading.addColorStop(0.15, "rgba(0, 0, 0, 0.05)");
    spineShading.addColorStop(0.5, "rgba(255, 255, 255, 0.15)");
    spineShading.addColorStop(0.85, "rgba(0, 0, 0, 0.05)");
    spineShading.addColorStop(1.0, "rgba(0, 0, 0, 0.45)");
    ctx.fillStyle = spineShading;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Left and right decorative foil bars
    ctx.fillStyle = accentColor;
    ctx.fillRect(35, 20, 8, canvas.height - 40);
    ctx.fillRect(canvas.width - 43, 20, 8, canvas.height - 40);

    // Horizontal title centered
    ctx.font = "900 64px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    ctx.fillText(title + " • " + category, canvas.width / 2, canvas.height / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function BookShelfModel() {
  const { scene } = useGLTF("/models/book_shelf.glb");

  const shelfScene = useMemo(() => {
    const cloned = scene.clone(true);

    let bookIdx = 0;
    cloned.traverse((child: any) => {
      if (child.isMesh) {
        const name = (child.name || "").toLowerCase();
        const parentName = (child.parent ? child.parent.name : "").toLowerCase();
        const isBook = name.includes("book") || parentName.includes("book");

        if (isBook) {
          const cfg = CODING_BOOKS_CONFIG[bookIdx % CODING_BOOKS_CONFIG.length];
          bookIdx++;

          // Clone geometry to safely adjust UV mapping specifically for this book spine
          child.geometry = child.geometry.clone();
          const pos = child.geometry.attributes.position;
          const uv = child.geometry.attributes.uv;
          const box = new THREE.Box3().setFromBufferAttribute(pos);
          const size = new THREE.Vector3();
          box.getSize(size);

          const isHorizontal = size.y < size.x;

          // Remap UV coordinates on the front-facing spine
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const z = pos.getZ(i);

            if (z >= box.max.z - 0.8) {
              const u = (x - box.min.x) / (size.x || 1);
              const v = (y - box.min.y) / (size.y || 1);
              uv.setXY(i, u, v);
            } else {
              // Side covers & pages get solid background color from texture corner
              uv.setXY(i, 0.05, 0.05);
            }
          }
          uv.needsUpdate = true;

          // Generate custom coding language spine texture
          const texture = createSpineTexture(cfg.title, cfg.category, cfg.bg, cfg.text, cfg.accent, isHorizontal);

          child.material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.35,
            metalness: 0.05,
          });
        } else {
          // Clean modern white bookshelf frame
          child.material = child.material.clone();
          child.material.color = new THREE.Color("#f8fafc");
          child.material.roughness = 0.3;
          child.material.metalness = 0.05;
        }

        child.material.needsUpdate = true;
      }
    });

    return cloned;
  }, [scene]);

  return (
    <group>
      <primitive
        object={shelfScene}
        position={[-14.4, -2.19, -5.0]}
        rotation={[0, 0, 0]}
        scale={[0.082, 0.082, 0.082]}
      />
      {/* Soft warm illumination across bookshelf tiers to ensure coding titles are crisp and visible */}
      <pointLight
        position={[-10.7, 1.8, -3.8]}
        color="#ffffff"
        intensity={1.2}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}

function IndoorPlantModel() {
  const { scene } = useGLTF("/models/indoor_plant.glb");

  const plantScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material.needsUpdate = true;
      }
    });
    return cloned;
  }, [scene]);

  return (
    <primitive
      object={plantScene}
      position={[-8.2, -2.19, -4.6]}
      rotation={[0, Math.PI / 6, 0]}
      scale={[0.45, 0.45, 0.45]}
    />
  );
}

useGLTF.preload("/models/indoor_plant.glb");

function WallClockModel({ isLightOn = true }: { isLightOn?: boolean }) {
  const hourRef = useRef<THREE.Group>(null);
  const minuteRef = useRef<THREE.Group>(null);
  const secondRef = useRef<THREE.Group>(null);

  // Generate crisp Swiss luxury clock dial texture matching Room_Portfolio aesthetic
  const dialTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const cx = 512;
    const cy = 512;
    const r = 490;

    // Solid crisp pure white dial
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 1024, 1024);

    // Outer circular border ring
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
    ctx.stroke();

    // Inner track ring
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 56, 0, Math.PI * 2);
    ctx.stroke();

    // 60 Minute / Second ticks
    for (let i = 0; i < 60; i++) {
      const angle = (i * Math.PI) / 30;
      const isHour = i % 5 === 0;
      const len = isHour ? 46 : 18;
      const outerR = r - 10;
      const innerR = outerR - len;

      ctx.strokeStyle = isHour ? "#020617" : "#64748b";
      ctx.lineWidth = isHour ? 14 : 5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.sin(angle) * innerR, cy - Math.cos(angle) * innerR);
      ctx.lineTo(cx + Math.sin(angle) * outerR, cy - Math.cos(angle) * outerR);
      ctx.stroke();
    }

    // 12 Hour Numbers (1, 2, ... 12) in bold high-contrast deep black
    ctx.fillStyle = "#020617";
    ctx.font = '900 96px "Inter", "Segoe UI", "Montserrat", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let num = 1; num <= 12; num++) {
      const angle = (num * Math.PI) / 6;
      const textR = r - 118;
      const x = cx + Math.sin(angle) * textR;
      const y = cy - Math.cos(angle) * textR;
      ctx.fillText(num.toString(), x, y);
    }

    // Subtle luxury brand imprint below 12
    ctx.font = '700 24px monospace';
    ctx.fillStyle = "#64748b";
    ctx.fillText("QUARTZ", cx, cy - 130);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame(() => {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const millis = now.getMilliseconds();

    const smoothSec = seconds + millis / 1000;
    const smoothMin = minutes + smoothSec / 60;
    const smoothHr = hours + smoothMin / 60;

    // Smooth clockwise rotation starting from 12 o'clock (+Y)
    if (secondRef.current) {
      secondRef.current.rotation.z = -THREE.MathUtils.degToRad(6 * smoothSec);
    }
    if (minuteRef.current) {
      minuteRef.current.rotation.z = -THREE.MathUtils.degToRad(6 * smoothMin);
    }
    if (hourRef.current) {
      hourRef.current.rotation.z = -THREE.MathUtils.degToRad(30 * smoothHr);
    }
  });

  return (
    <group position={[7.6, 6.05, -5.22]} scale={[0.68, 0.68, 0.68]}>
      {/* Outer Frame Back & Rim (Recessed slightly so front face is at Z = 0.01) */}
      <mesh position={[0, 0, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.10, 64]} />
        <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.6} />
      </mesh>

      {/* Outer Bevel Accent Ring (At Z = 0.02) */}
      <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.20, 1.20, 0.02, 64]} />
        <meshStandardMaterial color="#475569" roughness={0.25} metalness={0.8} />
      </mesh>

      {/* Clock Face Dial with Numbers 1-12 and Ticks (Positioned cleanly at Z = 0.035, in front of frame) */}
      <mesh position={[0, 0, 0.035]} rotation={[0, 0, 0]}>
        <circleGeometry args={[1.18, 64]} />
        <meshStandardMaterial
          map={dialTexture || undefined}
          color="#ffffff"
          roughness={0.2}
          metalness={0.0}
          emissive="#ffffff"
          emissiveIntensity={isLightOn ? 0.12 : 0.02}
        />
      </mesh>

      {/* 3D Moving Clock Hands */}
      <group position={[0, 0, 0.045]}>
        {/* Hour Hand */}
        <group ref={hourRef} position={[0, 0, 0.01]}>
          <mesh position={[0, 0.32, 0]}>
            <boxGeometry args={[0.08, 0.64, 0.02]} />
            <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.4} />
          </mesh>
        </group>

        {/* Minute Hand */}
        <group ref={minuteRef} position={[0, 0, 0.02]}>
          <mesh position={[0, 0.44, 0]}>
            <boxGeometry args={[0.052, 0.88, 0.02]} />
            <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.4} />
          </mesh>
        </group>

        {/* Second Hand (Vibrant Ferrari Red with Counterbalance, subtle glow) */}
        <group ref={secondRef} position={[0, 0, 0.03]}>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.022, 1.02, 0.015]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={isLightOn ? 0.25 : 0.05} />
          </mesh>
          <mesh position={[0, -0.16, 0]}>
            <boxGeometry args={[0.035, 0.32, 0.015]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={isLightOn ? 0.25 : 0.05} />
          </mesh>
        </group>

        {/* Center Pivot Cap Pin */}
        <mesh position={[0, 0, 0.045]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.035, 32]} />
          <meshStandardMaterial color="#dc2626" roughness={0.2} metalness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload("/models/book_shelf.glb");

interface RoomEnvironmentProps {
  isLightOn?: boolean;
  onToggleLight?: () => void;
}

function FloatingCozyWallShelf({ isLightOn = true }: { isLightOn?: boolean }) {
  const { scene } = useGLTF("/models/floating_center_shelf.glb");

  const shelfScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.updateMatrixWorld(true);

    cloned.traverse((child: any) => {
      if (child.isMesh) {
        // Top shelf items are at Y >= 0.45 in model space
        const box = new THREE.Box3().setFromObject(child);
        if (box.min.y >= 0.45) {
          child.visible = true;
          child.material = child.material.clone();

          const matName = (child.material?.name || "").toLowerCase();
          const nodeName = (child.name || "").toLowerCase();

          if (matName.includes("light") || nodeName.includes("cube003")) {
            // Built-in under-shelf LED strip
            child.material.emissive = new THREE.Color("#ffffff");
            child.material.emissiveIntensity = isLightOn ? 3.5 : 0.3;
          } else if (matName.includes("material_0") || nodeName.includes("cube002")) {
            // Crisp Nordic white floating shelf board
            child.material.color = new THREE.Color("#f8fafc");
            child.material.roughness = 0.3;
          }

          if (child.material.map) {
            child.material.map.colorSpace = THREE.SRGBColorSpace;
          }
          child.material.needsUpdate = true;
        } else {
          // Hide TV frame, backing panel, and bottom console drawer
          child.visible = false;
        }
      }
    });

    return cloned;
  }, [scene, isLightOn]);

  // Glowing fairy lights draped gracefully along the front edge of the wider shelf
  const lightBulbs: [number, number, number][] = [
    [-3.15, 0.18, 0.90],
    [-2.6, 0.14, 0.92],
    [-2.0, 0.18, 0.90],
    [-1.4, 0.14, 0.92],
    [-0.8, 0.18, 0.90],
    [-0.2, 0.14, 0.92],
    [0.4, 0.18, 0.90],
    [1.0, 0.15, 0.92],
    [1.5, 0.20, 0.90],
    [2.0, 0.30, 0.90],
    [2.4, 0.52, 0.88],
    [2.75, 0.85, 0.82],
    [3.05, 0.60, 0.70],
    [3.25, 0.18, 0.48],
    [3.35, -0.4, 0.26],
    [3.4, -0.9, 0.15],
    [3.45, -1.4, 0.06],
  ];

  return (
    // Positioned elevated at Y = 4.15 with enlarged scale 3.8 for a prominent, beautiful presence
    <group position={[0, 4.15, -5.28]}>
      {/* 3D Model Top Shelf (Sailboat bookends, books, and cotton flowers vase) */}
      <primitive
        object={shelfScene}
        position={[0, -0.499 * 3.8, -0.019 * 3.8]}
        rotation={[0, 0, 0]}
        scale={[3.8, 3.8, 3.8]}
      />

      {/* Under-shelf Wall Brackets */}
      {[-2.6, 2.6].map((x, idx) => (
        <group key={idx} position={[x, -0.18, 0.3]}>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.06, 0.36, 0.65]} />
            <meshStandardMaterial color="#64748b" roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Fairy String Lights (Glowing Garland Bulbs) */}
      <group>
        {lightBulbs.map(([bx, by, bz], idx) => (
          <mesh key={idx} position={[bx, by, bz]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#fef08a"
              emissiveIntensity={isLightOn ? 4.0 : 2.5}
            />
          </mesh>
        ))}
        {/* Black Wire Line Connection */}
        <mesh position={[0, 0.16, 0.90]}>
          <boxGeometry args={[6.55, 0.012, 0.012]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[3.4, -0.7, 0.18]}>
          <boxGeometry args={[0.012, 1.6, 0.012]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        {/* Wall Electrical Outlet at Bottom Right */}
        <group position={[3.4, -1.6, 0.05]}>
          <mesh>
            <boxGeometry args={[0.22, 0.32, 0.03]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.04, 0.02]}>
            <circleGeometry args={[0.035, 12]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/models/floating_center_shelf.glb");

function ShelfDecorativeSetModel({ isLightOn = true }: { isLightOn?: boolean }) {
  const { scene } = useGLTF("/models/shelf_decorative_set.glb");

  const shelfScene = useMemo(() => {
    const cloned = scene.clone(true);

    cloned.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material.roughness = Math.min(child.material.roughness ?? 0.5, 0.6);
        child.material.needsUpdate = true;
      }
    });

    return cloned;
  }, [scene]);

  return (
    <group position={[-10.63, 4.00, -4.45]}>
      <primitive
        object={shelfScene}
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        scale={[0.032, 0.032, 0.032]}
      />
      {/* Soft warm accent light illuminating the decorative set on top of the bookshelf */}
      <pointLight
        position={[0, 1.0, 0.5]}
        color="#fef08a"
        intensity={isLightOn ? 1.4 : 0.2}
        distance={3.5}
        decay={2}
      />
    </group>
  );
}

useGLTF.preload("/models/shelf_decorative_set.glb");

let cachedFuturisticGradientTexture: THREE.CanvasTexture | null = null;

function getFuturisticGradientTexture(): THREE.CanvasTexture {
  if (cachedFuturisticGradientTexture) return cachedFuturisticGradientTexture;

  const canvas = document.createElement("canvas");
  canvas.width = 2800;
  canvas.height = 390;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 2800, 390);
    const cx = 1400;

    // 1. Top line: — WELCOME TO MY WORKSPACE —
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = 'bold 32px "Montserrat", "Century Gothic", "Segoe UI", sans-serif';
    ctx.fillStyle = "#b45309";

    const topText = "W E L C O M E   T O   M Y   W O R K S P A C E";
    const topW = ctx.measureText(topText).width;
    ctx.fillText(topText, cx, 55);

    // Left dash (cyan) and right dash (magenta)
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#0284c7";
    ctx.beginPath();
    ctx.moveTo(cx - topW / 2 - 80, 55);
    ctx.lineTo(cx - topW / 2 - 20, 55);
    ctx.stroke();

    ctx.strokeStyle = "#c026d3";
    ctx.beginPath();
    ctx.moveTo(cx + topW / 2 + 20, 55);
    ctx.lineTo(cx + topW / 2 + 80, 55);
    ctx.stroke();

    // 2. HELLO, I'M
    ctx.font = 'bold 36px "Montserrat", "Century Gothic", "Segoe UI", sans-serif';
    ctx.fillStyle = "#334155";
    ctx.fillText("H E L L O ,   I ' M", cx, 115);

    // 3. Name: Mounika Devireddy with horizontal electric-cyan to neon-magenta gradient
    const nameText = "Mounika Devireddy";
    ctx.font = '900 145px "Inter", "Segoe UI", "Montserrat", -apple-system, sans-serif';
    const nameW = ctx.measureText(nameText).width;
    const nameX1 = cx - nameW / 2;
    const nameX2 = cx + nameW / 2;
    const nameY = 220;

    const grad = ctx.createLinearGradient(nameX1, 0, nameX2, 0);
    grad.addColorStop(0.0, "#00b4d8"); // Rich Vivid Cyan
    grad.addColorStop(0.28, "#0284c7"); // Sky Blue
    grad.addColorStop(0.55, "#6366f1"); // Indigo
    grad.addColorStop(0.82, "#a855f7"); // Purple
    grad.addColorStop(1.0, "#d946ef"); // Neon Magenta

    // Left laser beam (cyan fading left)
    const laserLeftGrad = ctx.createLinearGradient(nameX1 - 420, 0, nameX1 - 25, 0);
    laserLeftGrad.addColorStop(0, "rgba(2, 132, 199, 0)");
    laserLeftGrad.addColorStop(1, "#0284c7");
    ctx.save();
    ctx.shadowColor = "rgba(2, 132, 199, 0.4)";
    ctx.shadowBlur = 8;
    ctx.strokeStyle = laserLeftGrad;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(nameX1 - 420, nameY);
    ctx.lineTo(nameX1 - 25, nameY);
    ctx.stroke();
    ctx.restore();

    // Right laser beam (neon magenta fading right)
    const laserRightGrad = ctx.createLinearGradient(nameX2 + 25, 0, nameX2 + 420, 0);
    laserRightGrad.addColorStop(0, "#d946ef");
    laserRightGrad.addColorStop(1, "rgba(217, 70, 239, 0)");
    ctx.save();
    ctx.shadowColor = "rgba(217, 70, 239, 0.4)";
    ctx.shadowBlur = 8;
    ctx.strokeStyle = laserRightGrad;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(nameX2 + 25, nameY);
    ctx.lineTo(nameX2 + 420, nameY);
    ctx.stroke();
    ctx.restore();

    // Soft subtle shadow behind name for separation on ivory wall
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.25)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = grad;
    ctx.fillText(nameText, cx, nameY);
    ctx.restore();

    // Solid Crisp Text Pass (Zero blur!)
    ctx.fillStyle = grad;
    ctx.fillText(nameText, cx, nameY);

    // Fine white edge contour highlight for 100% razor-sharp contrast
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.strokeText(nameText, cx, nameY);

    // 4. Gradient underline beneath name
    const lineGrad = ctx.createLinearGradient(nameX1 - 50, 0, nameX2 + 50, 0);
    lineGrad.addColorStop(0, "rgba(2, 132, 199, 0)");
    lineGrad.addColorStop(0.12, "#0284c7");
    lineGrad.addColorStop(0.5, "#6366f1");
    lineGrad.addColorStop(0.88, "#d946ef");
    lineGrad.addColorStop(1, "rgba(217, 70, 239, 0)");

    ctx.save();
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 4.0;
    ctx.beginPath();
    ctx.moveTo(nameX1 - 50, nameY + 56);
    ctx.lineTo(nameX2 + 50, nameY + 56);
    ctx.stroke();
    ctx.restore();

    // 5. Subtitle below line (crisp slate-700)
    ctx.font = 'bold 36px "Montserrat", "Segoe UI", sans-serif';
    ctx.fillStyle = "#334155";
    ctx.shadowBlur = 0;
    ctx.fillText("Full Stack & Mobile Developer (Flutter • Java • Spring Boot • React)", cx, nameY + 110);
  }

  cachedFuturisticGradientTexture = new THREE.CanvasTexture(canvas);
  cachedFuturisticGradientTexture.colorSpace = THREE.SRGBColorSpace;
  cachedFuturisticGradientTexture.minFilter = THREE.LinearFilter;
  cachedFuturisticGradientTexture.magFilter = THREE.LinearFilter;
  cachedFuturisticGradientTexture.generateMipmaps = false;
  cachedFuturisticGradientTexture.needsUpdate = true;
  return cachedFuturisticGradientTexture;
}

export function RoomEnvironment({ isLightOn = true, onToggleLight }: RoomEnvironmentProps) {
  return (
    <group>
      {/* ========================================================================= */}
      {/* 1. CUSTOM WARM ALMOND CREAM FLOOR (#f2debf) & FULL CEILING NEON GRID LIGHTS */}
      {/* ========================================================================= */}
      {/* High-End Reflective Polished Floor (#f2debf) */}
      <mesh position={[0, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[45, 45]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          resolution={1024}
          mirror={0.32}
          mixBlur={0.85}
          mixStrength={1.1}
          roughness={0.4}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#f2debf"
          metalness={0.06}
        />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 8.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[45, 45]} />
        <meshStandardMaterial color="#0f0c1b" roughness={0.9} />
      </mesh>

      {/* Full Ceiling Illuminated White Neon Light Grid Bars Covering the ENTIRE Top */}
      <group position={[0, 8.45, 0]}>
        {/* Longitudinal neon lines spanning across the entire ceiling width (X = -14 to +14) */}
        {[-14.0, -10.5, -7.0, -3.5, 0, 3.5, 7.0, 10.5, 14.0].map((x, idx) => (
          <mesh key={`cx-${idx}`} position={[x, 0, 6.5]}>
            <boxGeometry args={[0.08, 0.04, 24.0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={isLightOn ? 3.0 : 0.3}
            />
          </mesh>
        ))}

        {/* Transverse neon lines spanning across the entire ceiling depth (Z = -5.2 to +18.2) */}
        {[-5.2, -2.3, 0.6, 3.5, 6.5, 9.5, 12.5, 15.4, 18.2].map((z, idx) => (
          <mesh key={`cz-${idx}`} position={[0, 0, z]}>
            <boxGeometry args={[28.4, 0.04, 0.08]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={isLightOn ? 3.0 : 0.3}
            />
          </mesh>
        ))}

        {/* Perimeter framing neon trims along the outer ceiling borders */}
        <mesh position={[-14.2, 0, 6.5]}>
          <boxGeometry args={[0.1, 0.04, 24.0]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={isLightOn ? 3.2 : 0.3} />
        </mesh>
        <mesh position={[14.2, 0, 6.5]}>
          <boxGeometry args={[0.1, 0.04, 24.0]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={isLightOn ? 3.2 : 0.3} />
        </mesh>
        <mesh position={[0, 0, -5.3]}>
          <boxGeometry args={[28.4, 0.04, 0.1]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={isLightOn ? 3.2 : 0.3} />
        </mesh>
        <mesh position={[0, 0, 18.3]}>
          <boxGeometry args={[28.4, 0.04, 0.1]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={isLightOn ? 3.2 : 0.3} />
        </mesh>
      </group>

      {/* ========================================================================= */}
      {/* 2. CUSTOM ARCHITECTURAL ROOM WALLS (FRONT #f2ede4, SIDES #f5efe6) */}
      {/* ========================================================================= */}
      {/* Main Full Front/Back Wall (#f2ede4) */}
      <mesh position={[0, 3.15, -5.5]}>
        <boxGeometry args={[30.0, 11.5, 0.4]} />
        <meshStandardMaterial color="#f2ede4" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* Back Wall Horizontal Ambient Trim Line */}
      <mesh position={[0, 0.2, -5.25]}>
        <boxGeometry args={[30.0, 0.05, 0.04]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Left Side Wall (#f5efe6, Positioned at X = -14.8) */}
      <mesh position={[-14.8, 3.15, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[35, 11.5, 0.4]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* Right Side Wall (#f5efe6, Positioned at X = +14.8) */}
      <mesh position={[14.8, 3.15, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[35, 11.5, 0.4]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* 4. FUTURISTIC GRADIENT WALL TYPOGRAPHY (MATCHES OPTION 4) */}
      <mesh position={[0, 6.50, -5.24]}>
        <planeGeometry args={[13.0, 1.80]} />
        <meshBasicMaterial
          map={getFuturisticGradientTexture()}
          transparent
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>

      {/* Cozy Wall Floating Shelf with Fairy Lights (Positioned directly above Monitor) */}
      <FloatingCozyWallShelf isLightOn={isLightOn} />

      {/* ========================================================================= */}
      {/* 3B. INTERACTIVE 3D LIGHT SWITCH ON/OFF BUTTON (WHITE BOARD, PURPLE SWITCH) */}
      {/* ========================================================================= */}
      <group
        position={[11.2, 3.2, -5.25]}
        scale={[0.64, 0.64, 0.64]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleLight?.();
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Generous invisible hit collider to ensure clicks register reliably from any view angle */}
        <mesh position={[0, 0, 0.06]} visible={false}>
          <boxGeometry args={[0.9, 1.3, 0.2]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        {/* Sleek White Switch Plate Board */}
        <RoundedBox args={[0.75, 1.15, 0.08]} radius={0.06}>
          <meshStandardMaterial color="#ffffff" roughness={0.25} metalness={0.05} />
        </RoundedBox>

        {/* Outer White Bevel Edge Accent */}
        <mesh position={[0, 0, 0.042]}>
          <boxGeometry args={[0.78, 1.18, 0.01]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
        </mesh>

        <Text position={[0, 0.4, 0.05]} fontSize={0.095} color="#3b0764" anchorX="center" fontWeight="900">
          LIGHT SWITCH
        </Text>

        {/* 3D Physical Rocker Switch Button (DARK PURPLE COLOR) */}
        <group position={[0, -0.02, 0.06]} rotation={[isLightOn ? -0.2 : 0.2, 0, 0]}>
          <RoundedBox args={[0.35, 0.45, 0.1]} radius={0.04}>
            <meshStandardMaterial color="#3b0764" roughness={0.3} metalness={0.2} />
          </RoundedBox>
          <Text position={[0, 0, 0.06]} fontSize={0.11} color="#fde047" anchorX="center" anchorY="middle" fontWeight="900">
            {isLightOn ? "ON" : "OFF"}
          </Text>
        </group>

        {/* Status Indicator LED Sphere */}
        <mesh position={[0, -0.42, 0.05]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial
            color={isLightOn ? "#22c55e" : "#ef4444"}
            emissive={isLightOn ? "#22c55e" : "#ef4444"}
            emissiveIntensity={3.0}
          />
        </mesh>
      </group>

      {/* ========================================================================= */}
      {/* 4. TALL WHITE BOOKSHELF, INDOOR PLANT & FRONT WALL CLOCK                   */}
      {/* ========================================================================= */}
      <BookShelfModel />
      <ShelfDecorativeSetModel isLightOn={isLightOn} />
      <IndoorPlantModel />
      <WallClockModel isLightOn={isLightOn} />
    </group>
  );
}
