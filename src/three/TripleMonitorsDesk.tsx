import { useRef, useMemo, useEffect, useState, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useVideoTexture, Text, RoundedBox, Html } from "@react-three/drei";
import * as THREE from "three";
import InnerPortfolio from "../components/InnerPortfolio";

function drawPhoneCanvas(ctx: CanvasRenderingContext2D, isHovered: boolean) {
  ctx.clearRect(0, 0, 512, 1024);

  if (!isHovered) {
    // Standby Lock Screen (Sleek Dark AMOLED)
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, "#060912");
    grad.addColorStop(0.5, "#0d1527");
    grad.addColorStop(1, "#040710");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Glowing cyan ambient aura
    const waveGrad = ctx.createRadialGradient(256, 920, 20, 256, 920, 260);
    waveGrad.addColorStop(0, "rgba(56, 189, 248, 0.35)");
    waveGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = waveGrad;
    ctx.beginPath();
    ctx.arc(256, 920, 260, 0, Math.PI * 2);
    ctx.fill();

    // Status bar
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 26px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("12:45", 48, 90);
    ctx.textAlign = "right";
    ctx.fillText("5G 100%", 464, 90);

    // Digital Clock
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 92px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("12:45", 256, 290);

    ctx.font = "600 26px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("Wednesday, October 28", 256, 350);

    // Floating callout card
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.roundRect(56, 560, 400, 160, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = "bold 28px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Mounika's Phone", 256, 620);

    ctx.font = "600 22px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("✨ Hover to Wake Up", 256, 672);

    // Bottom swipe bar
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(176, 960, 160, 8, 4);
    ctx.fill();
  } else {
    // Awake Active Mini Profile & App Showcase
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, "#080e1c");
    grad.addColorStop(0.3, "#0f1a30");
    grad.addColorStop(1, "#070c18");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Top flare
    const topGlow = ctx.createRadialGradient(256, 100, 10, 256, 100, 280);
    topGlow.addColorStop(0, "rgba(56, 189, 248, 0.45)");
    topGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, 512, 320);

    // Status bar
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 26px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("12:45", 48, 90);
    ctx.textAlign = "right";
    ctx.fillText("5G 100%", 464, 90);

    // Avatar with glowing gradient ring
    ctx.textAlign = "center";
    ctx.beginPath();
    ctx.arc(256, 175, 46, 0, Math.PI * 2);
    const ringGrad = ctx.createLinearGradient(210, 129, 302, 221);
    ringGrad.addColorStop(0, "#38bdf8");
    ringGrad.addColorStop(1, "#818cf8");
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#1e293b";
    ctx.fill();

    ctx.font = "bold 32px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("MD", 256, 187);

    // Name & Title
    ctx.font = "bold 30px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Mounika Devireddy", 256, 255);

    ctx.font = "600 20px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("Full Stack & Mobile Engineer", 256, 290);

    // Mobile App Showcase Card
    ctx.fillStyle = "rgba(30, 41, 59, 0.92)";
    ctx.beginPath();
    ctx.roundRect(36, 330, 440, 250, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // App Badge
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.beginPath();
    ctx.roundRect(56, 350, 160, 32, 16);
    ctx.fill();
    ctx.font = "bold 15px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("FLUTTER APP", 136, 372);

    ctx.font = "bold 24px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText("RAISE Rice AI App", 56, 420);

    ctx.font = "500 17px sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("Mobile AI for Crop Health & Stress", 56, 455);
    ctx.fillText("Published on Google Play Store", 56, 482);

    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = "#4ade80";
    ctx.fillText("● Live Production App", 56, 530);

    // Quick Contacts Bar
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.roundRect(36, 610, 440, 110, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = "600 18px sans-serif";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("Quick Connect Channels", 256, 648);

    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("✉ Email   •   💼 LinkedIn   •   🐙 GitHub", 256, 688);

    // Action button
    const btnGrad = ctx.createLinearGradient(56, 750, 456, 820);
    btnGrad.addColorStop(0, "#0284c7");
    btnGrad.addColorStop(1, "#6366f1");
    ctx.fillStyle = btnGrad;
    ctx.beginPath();
    ctx.roundRect(56, 750, 400, 72, 36);
    ctx.fill();

    ctx.font = "bold 22px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("🔍 Click to Zoom In", 256, 794);

    // Bottom swipe bar
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(176, 960, 160, 8, 4);
    ctx.fill();
  }
}

function createPhoneScreenTexture(isHovered: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) drawPhoneCanvas(ctx, isHovered);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function InteractivePhoneScreen({
  isHovered,
  activeSection,
  onPointerOver,
  onPointerOut,
  onClick,
}: {
  isHovered: boolean;
  activeSection?: string;
  onPointerOver: (e: any) => void;
  onPointerOut: (e: any) => void;
  onClick: (e: any) => void;
}) {
  const standbyTex = useMemo(() => createPhoneScreenTexture(false), []);
  const awakeTex = useMemo(() => createPhoneScreenTexture(true), []);
  const meshRef = useRef<THREE.Mesh>(null);
  const showHover = isHovered && activeSection !== "phone";

  useFrame((state) => {
    if (meshRef.current && showHover) {
      const t = state.clock.getElapsedTime();
      const s = 1.0 + 0.008 * Math.sin(t * 6);
      meshRef.current.scale.set(s, s, 1);
    } else if (meshRef.current) {
      meshRef.current.scale.set(1, 1, 1);
    }
  });

  return (
    <group
      position={[0.026, 1.325, -2.015]}
      rotation={[-0.275, 0, 0]}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      {/* Invisible hit collider for easy hovering and tapping */}
      <mesh position={[0, 0, 0.01]} visible={false}>
        <planeGeometry args={[0.26, 0.48]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Phone Screen Mesh (proportional to physical phone glass) */}
      <mesh ref={meshRef} position={[0, 0, 0.002]} visible={activeSection !== "phone"}>
        <planeGeometry args={[0.210, 0.418]} />
        <meshBasicMaterial
          map={showHover ? awakeTex : standbyTex}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Sleek Glowing Pure White Frame Outline on Hover (hidden when zoomed into phone) */}
      {showHover && (
        <>
          <mesh position={[0, 0, -0.001]}>
            <planeGeometry args={[0.222, 0.430]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.92}
              side={THREE.DoubleSide}
            />
          </mesh>
          <group position={[0, 0, 0.004]}>
            {/* Top border */}
            <mesh position={[0, 0.207, 0]}>
              <planeGeometry args={[0.210, 0.006]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            {/* Bottom border */}
            <mesh position={[0, -0.207, 0]}>
              <planeGeometry args={[0.210, 0.006]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            {/* Left border */}
            <mesh position={[-0.103, 0, 0]}>
              <planeGeometry args={[0.006, 0.418]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            {/* Right border */}
            <mesh position={[0.103, 0, 0]}>
              <planeGeometry args={[0.006, 0.418]} />
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
          </group>
        </>
      )}

      {/* Floating 3D Tooltip Badge (shown in room overview, hidden when already focused) */}
      {showHover && (
        <group position={[0, 0.24, 0.03]} rotation={[0.275, 0, 0]}>
          <RoundedBox args={[0.48, 0.10, 0.02]} radius={0.03}>
            <meshStandardMaterial
              color="#090d16"
              emissive="#ffffff"
              emissiveIntensity={0.5}
              roughness={0.2}
              metalness={0.8}
            />
          </RoundedBox>
          <Text
            position={[0, 0, 0.015]}
            fontSize={0.038}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            📱 MOBILE • CLICK TO ZOOM
          </Text>
        </group>
      )}
    </group>
  );
}

function MonitorScreenVideo({
  isHovered,
  activeSection,
  onPointerOver,
  onPointerOut,
  onClick,
}: {
  isHovered: boolean;
  activeSection?: string;
  onPointerOver: (e: any) => void;
  onPointerOut: (e: any) => void;
  onClick: (e: any) => void;
}) {
  const texture = useVideoTexture("/assets/desktopWallpaper.mp4", {
    loop: true,
    muted: true,
    start: true,
  });

  const screenGeometry = useMemo(() => {
    const width = 2.36;
    const height = 1.46;
    const segmentsX = 48;
    const geo = new THREE.PlaneGeometry(width, height, segmentsX, 1);
    const pos = geo.attributes.position;
    const R = 5.12;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const zOffset = R - Math.sqrt(Math.max(0.01, R * R - x * x));
      pos.setZ(i, zOffset);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Curved border ripple geometry
  const rippleGeometry = useMemo(() => {
    const width = 2.42;
    const height = 1.52;
    const segmentsX = 48;
    const geo = new THREE.PlaneGeometry(width, height, segmentsX, 1);
    const pos = geo.attributes.position;
    const R = 5.12;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const zOffset = R - Math.sqrt(Math.max(0.01, R * R - x * x));
      pos.setZ(i, zOffset);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Curved top/bottom border edge geometry
  const horizontalBorderGeometry = useMemo(() => {
    const width = 2.36;
    const height = 0.024;
    const segmentsX = 48;
    const geo = new THREE.PlaneGeometry(width, height, segmentsX, 1);
    const pos = geo.attributes.position;
    const R = 5.12;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const zOffset = R - Math.sqrt(Math.max(0.01, R * R - x * x));
      pos.setZ(i, zOffset);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const rippleRef = useRef<THREE.Mesh>(null);
  const showHover = isHovered && activeSection !== "monitor";

  useFrame((state) => {
    if (rippleRef.current && showHover) {
      const t = state.clock.getElapsedTime();
      const pulse = 0.82 + 0.18 * Math.sin(t * 6);
      (rippleRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
      const s = 1.0 + 0.008 * Math.sin(t * 4);
      rippleRef.current.scale.set(s, s, 1);
    }
  });

  useEffect(() => {
    if (texture && texture.image) {
      texture.image.muted = true;
      texture.image.play().catch(() => {});
    }
  }, [texture]);

  return (
    <group
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      {/* Animated Glowing Curved White Border Outline Behind (hidden when zoomed into monitor) */}
      <mesh
        ref={rippleRef}
        geometry={rippleGeometry}
        position={[0.026, 2.642, -3.006]}
        rotation={[-0.082, 0, 0]}
        visible={showHover}
      >
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Front Glowing Curved Pure White Border Frame on Hover (hidden when zoomed into monitor) */}
      {showHover && (
        <group position={[0.026, 2.642, -2.996]} rotation={[-0.082, 0, 0]}>
          {/* Top border edge */}
          <mesh geometry={horizontalBorderGeometry} position={[0, 0.718, 0]}>
            <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          {/* Bottom border edge */}
          <mesh geometry={horizontalBorderGeometry} position={[0, -0.718, 0]}>
            <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          {/* Left border edge */}
          <mesh position={[-1.168, 0, 0.133]} rotation={[0, 0.231, 0]}>
            <planeGeometry args={[0.024, 1.46]} />
            <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          {/* Right border edge */}
          <mesh position={[1.168, 0, 0.133]} rotation={[0, -0.231, 0]}>
            <planeGeometry args={[0.024, 1.46]} />
            <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* Main Video Wallpaper Screen */}
      <mesh
        geometry={screenGeometry}
        position={[0.026, 2.642, -3.00]}
        rotation={[-0.082, 0, 0]}
        renderOrder={2}
        visible={activeSection !== "monitor"}
      >
        <meshBasicMaterial
          map={texture}
          toneMapped={false}
          side={THREE.DoubleSide}
          color={showHover ? "#ffffff" : "#e2e8f0"}
        />
      </mesh>

      {/* Floating 3D Tooltip Badge */}
      {showHover && (
        <group position={[0.026, 3.44, -2.90]} rotation={[-0.082, 0, 0]}>
          <RoundedBox args={[1.7, 0.26, 0.04]} radius={0.06}>
            <meshStandardMaterial
              color="#090d16"
              emissive="#ffffff"
              emissiveIntensity={0.5}
              roughness={0.2}
              metalness={0.8}
            />
          </RoundedBox>
          <Text
            position={[0, 0, 0.03]}
            fontSize={0.095}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            🖥️ WORKSPACE • CLICK TO ZOOM IN
          </Text>
        </group>
      )}
    </group>
  );
}

function PcDeskModel({
  isPhoneHovered,
  isMonitorHovered,
  onPointerOver,
  onPointerOut,
  onClick,
}: {
  isPhoneHovered: boolean;
  isMonitorHovered: boolean;
  onPointerOver: (e: any) => void;
  onPointerOut: (e: any) => void;
  onClick: (e: any) => void;
}) {
  const { scene } = useGLTF("/models/pc_desk.glb");
  const phoneMeshRef = useRef<any>(null);
  const displayMeshRef = useRef<any>(null);

  const pcDeskScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (child.name === "Chair") {
        child.scale.set(0.85, 0.85, 0.85);
        child.rotation.z = -0.18;
        child.position.z = 44.0;
      }

      if (child.name === "Display_Display_0") {
        child.material = child.material.clone();
        child.material.map = null;
        child.material.emissive = new THREE.Color("#000000");
        child.material.emissiveMap = null;
        child.material.color = new THREE.Color("#050508");
        child.material.roughness = 0.2;
        child.material.metalness = 0.8;
        child.material.needsUpdate = true;
        displayMeshRef.current = child;
      } else if (child.name === "Smartphone_Smartphone_0") {
        child.material = child.material.clone();
        phoneMeshRef.current = child;
      } else if (child.isMesh && child.material) {
        child.material = child.material.clone();
        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material.needsUpdate = true;
      }
    });
    return cloned;
  }, [scene]);

  useEffect(() => {
    if (phoneMeshRef.current && phoneMeshRef.current.material) {
      if (isPhoneHovered) {
        phoneMeshRef.current.material.emissive = new THREE.Color("#ffffff");
        phoneMeshRef.current.material.emissiveIntensity = 0.85;
      } else {
        phoneMeshRef.current.material.emissive = new THREE.Color("#000000");
        phoneMeshRef.current.material.emissiveIntensity = 0.0;
      }
      phoneMeshRef.current.material.needsUpdate = true;
    }
  }, [isPhoneHovered]);

  useEffect(() => {
    if (displayMeshRef.current && displayMeshRef.current.material) {
      if (isMonitorHovered) {
        displayMeshRef.current.material.emissive = new THREE.Color("#ffffff");
        displayMeshRef.current.material.emissiveIntensity = 0.85;
      } else {
        displayMeshRef.current.material.emissive = new THREE.Color("#000000");
        displayMeshRef.current.material.emissiveIntensity = 0.0;
      }
      displayMeshRef.current.material.needsUpdate = true;
    }
  }, [isMonitorHovered]);

  return (
    <primitive
      object={pcDeskScene}
      position={[0, -2.19, -2.2]}
      rotation={[0, 0, 0]}
      scale={[0.040, 0.040, 0.040]}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    />
  );
}

useGLTF.preload("/models/pc_desk.glb");

function GamingCpuTower() {
  const fanRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (fanRef.current) {
      fanRef.current.rotation.z = state.clock.elapsedTime * 4;
    }
  });

  return (
    <group position={[3.78, -1.28, -1.75]} scale={[1.15, 1.15, 1.15]}>
      {/* Floor Base Stand Plate */}
      <mesh position={[0, -0.605, 0]}>
        <boxGeometry args={[1.0, 0.06, 1.7]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Dark Glass PC Case Container */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.85, 1.15, 1.55]} />
        <meshPhysicalMaterial
          color="#0f172a"
          transmission={0.8}
          transparent
          opacity={0.85}
          roughness={0.15}
        />
      </mesh>

      {/* Front Glass Panel */}
      <mesh position={[0, 0, 0.78]}>
        <planeGeometry args={[0.8, 1.1]} />
        <meshPhysicalMaterial color="#0284c7" transmission={0.9} transparent opacity={0.4} />
      </mesh>

      {/* 3 Glowing Cyan RGB Fan Rings */}
      <group ref={fanRef} position={[0, 0, 0.76]}>
        {[-0.28, 0, 0.28].map((y, idx) => (
          <group key={idx} position={[0, y, 0]}>
            <mesh>
              <torusGeometry args={[0.11, 0.022, 16, 32]} />
              <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={3.0} />
            </mesh>
            <pointLight color="#38bdf8" intensity={2.5} distance={1.2} />
          </group>
        ))}
      </group>
    </group>
  );
}

function DeskCarpetModel() {
  const { scene } = useGLTF("/models/desk_carpet.glb");

  const carpetScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material.roughness = 0.95;
        child.material.metalness = 0.0;
        child.material.needsUpdate = true;
      }
    });
    return cloned;
  }, [scene]);

  return (
    <primitive
      object={carpetScene}
      position={[0, -2.04, -0.4]}
      rotation={[0, 0, 0]}
      scale={[7.0, 7.0, 7.0]}
    />
  );
}

useGLTF.preload("/models/desk_carpet.glb");

export function TripleMonitorsDesk({
  activeSection,
  onFocusMonitor,
  onFocusPhone,
  onExpand,
}: {
  activeSection?: string;
  onFocusMonitor?: () => void;
  onFocusPhone?: () => void;
  onExpand?: () => void;
}) {
  const [monitorHovered, setMonitorHovered] = useState(false);
  const [phoneHovered, setPhoneHovered] = useState(false);

  const isMonitorActiveHover = monitorHovered && activeSection !== "monitor";
  const isPhoneActiveHover = phoneHovered && activeSection !== "phone";

  useEffect(() => {
    if (activeSection === "monitor" || activeSection === "phone") {
      document.body.style.cursor = "auto";
    }
  }, [activeSection]);

  useEffect(() => {
    (window as any).__SET_HOVER__ = {
      monitor: (v: boolean) => {
        setMonitorHovered(v);
        document.body.style.cursor = v ? "pointer" : "auto";
      },
      phone: (v: boolean) => {
        setPhoneHovered(v);
        document.body.style.cursor = v ? "pointer" : "auto";
      },
    };
  }, []);

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    const name = e.object?.name || "";
    if ((name.includes("Smartphone") || name.includes("Phone")) && activeSection !== "phone") {
      setPhoneHovered(true);
      document.body.style.cursor = "pointer";
    } else if (name.includes("Display") && activeSection !== "monitor") {
      setMonitorHovered(true);
      document.body.style.cursor = "pointer";
    }
  };

  const handlePointerOut = () => {
    setPhoneHovered(false);
    setMonitorHovered(false);
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    const name = e.object?.name || "";
    if (name.includes("Smartphone") || name.includes("Phone")) {
      setPhoneHovered(false);
      document.body.style.cursor = "auto";
      if (activeSection === "phone") {
        onExpand?.();
      } else {
        onFocusPhone?.();
      }
    } else if (name.includes("Display")) {
      setMonitorHovered(false);
      document.body.style.cursor = "auto";
      if (activeSection === "monitor") {
        onExpand?.();
      } else {
        onFocusMonitor?.();
      }
    }
  };

  return (
    <group position={[0, -0.15, -1.8]}>
      {/* 0. Real 3D Ornate Medallion Carpet under Desk and Chair */}
      <DeskCarpetModel />

      {/* 1. Sleek Compact 3D Desktop System Model */}
      <PcDeskModel
        isPhoneHovered={isPhoneActiveHover}
        isMonitorHovered={isMonitorActiveHover}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />

      {/* 2. Interactive Phone Screen with Awakening & Mobile App Showcase */}
      <InteractivePhoneScreen
        isHovered={isPhoneActiveHover}
        activeSection={activeSection}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (activeSection !== "phone") {
            setPhoneHovered(true);
            document.body.style.cursor = "pointer";
          }
        }}
        onPointerOut={() => {
          setPhoneHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (activeSection === "phone") {
            onExpand?.();
          } else {
            onFocusPhone?.();
          }
        }}
      />

      {/* 3. Monitor Screen with Video Wallpaper, Animated Border Ripple & Click to Zoom */}
      <Suspense fallback={null}>
        <MonitorScreenVideo
          isHovered={isMonitorActiveHover}
          activeSection={activeSection}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (activeSection !== "monitor") {
              setMonitorHovered(true);
              document.body.style.cursor = "pointer";
            }
          }}
          onPointerOut={() => {
            setMonitorHovered(false);
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (activeSection === "monitor") {
              onExpand?.();
            } else {
              onFocusMonitor?.();
            }
          }}
        />
      </Suspense>

      {/* 4. Custom Gaming CPU Case with 3 Glowing Blue RGB Fan Rings Tucked Under Desk */}
      <GamingCpuTower />

      {/* 5. Embedded Interactive Desktop Portfolio Screen (Mounted on Monitor during Zoom) */}
      {activeSection === "monitor" && (
        <group position={[0.026, 2.642, -2.96]} rotation={[-0.082, 0, 0]}>
          <Html
            transform
            distanceFactor={0.54}
            zIndexRange={[2, 1]}
            wrapperClass="htmlMonitorScreen"
            style={{
              width: "1750px",
              height: "1080px",
              borderRadius: "12px",
              overflow: "hidden",
              background: "#0f172a",
              pointerEvents: "auto",
              userSelect: "auto",
            }}
          >
            <InnerPortfolio
              mode="desktop"
              onExit={() => {
                document.body.style.cursor = "auto";
                window.location.hash = "home";
              }}
              onExpand={onExpand}
            />
          </Html>
        </group>
      )}

      {/* 6. Embedded Interactive Smartphone Portfolio Screen (Mounted on Phone during Zoom) */}
      {activeSection === "phone" && (
        <group position={[0.026, 1.325, -2.010]} rotation={[-0.275, 0, 0]}>
          <Html
            transform
            distanceFactor={0.20}
            zIndexRange={[2, 1]}
            wrapperClass="htmlPhoneScreen"
            style={{
              width: "420px",
              height: "836px",
              borderRadius: "26px",
              overflow: "hidden",
              background: "#0f172a",
              boxShadow: "0 0 25px rgba(0,0,0,0.9)",
              pointerEvents: "auto",
              userSelect: "auto",
            }}
          >
            <InnerPortfolio
              mode="mobile"
              onExit={() => {
                document.body.style.cursor = "auto";
                window.location.hash = "home";
              }}
              onExpand={onExpand}
            />
          </Html>
        </group>
      )}
    </group>
  );
}
