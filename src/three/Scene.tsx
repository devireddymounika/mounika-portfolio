import { useRef, useEffect, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, useGLTF } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import gsap from "gsap";
import * as THREE from "three";

// Set local offline Draco decoder path to eliminate external CDN latency
useGLTF.setDecoderPath("/draco/");
import { RoomEnvironment } from "./RoomEnvironment";
import { TripleMonitorsDesk } from "./TripleMonitorsDesk";
import { HolographicSkillsBoard, HolographicProjectsBoard } from "./HolographicBoards";
import { FurnitureCorners } from "./FurnitureCorners";
import type { Project } from "../data/portfolioData";

interface SceneProps {
  activeSection: string;
  onExploreWork: () => void;
  onOpenProject: (project: Project) => void;
  onOpenSkillModal: () => void;
  onOpenContact: () => void;
  onFocusMonitor?: () => void;
  onFocusPhone?: () => void;
  onExpandScreen?: () => void;
}

function CameraRig({ activeSection }: { activeSection: string }) {
  const controlsRef = useRef<any>(null);
  const { camera, scene } = useThree();

  const targets: Record<string, { pos: [number, number, number]; lookAt: [number, number, number] }> = {
    home: { pos: [-0.5, 3.55, 14.2], lookAt: [0, 3.50, 0] },
    skills: { pos: [6.8, 3.2, 2.0], lookAt: [14.5, 3.2, 2.0] },
    projects: { pos: [-3.8, 3.2, 2.0], lookAt: [-14.5, 3.2, 2.0] },
    about: { pos: [-1.2, 0.5, 4.5], lookAt: [0, -0.4, -1.8] },
    experience: { pos: [-0.5, 3.55, 14.2], lookAt: [0, 3.50, 0] },
    education: { pos: [-0.5, 3.55, 14.2], lookAt: [0, 3.50, 0] },
    contact: { pos: [5.2, 1.2, 9.2], lookAt: [9.8, -0.4, 5.5] },
    monitor: { pos: [0.026, 2.580, -2.850], lookAt: [0.026, 2.492, -4.760] },
    phone: { pos: [0.026, 1.240, -3.200], lookAt: [0.026, 1.175, -3.810] },
  };

  useFrame(() => {
    (window as any).__CAMERA__ = camera;
    (window as any).__SCENE__ = scene;
    if (controlsRef.current) {
      (window as any).__CONTROLS__ = controlsRef.current;
    }
  });

  useEffect(() => {
    if (!controlsRef.current) return;
    const config = targets[activeSection] || targets.home;

    // Disable OrbitControls during tween to prevent spherical coordinates override
    controlsRef.current.enabled = false;
    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(controlsRef.current.target);

    gsap.to(camera.position, {
      x: config.pos[0],
      y: config.pos[1],
      z: config.pos[2],
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.updateProjectionMatrix();
      },
    });

    gsap.to(controlsRef.current.target, {
      x: config.lookAt[0],
      y: config.lookAt[1],
      z: config.lookAt[2],
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        if (controlsRef.current) {
          controlsRef.current.enabled = true;
          controlsRef.current.update();
        }
      },
    });
  }, [activeSection, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      minDistance={0.02}
      maxDistance={22}
      maxPolarAngle={Math.PI / 2 + 0.05}
      enablePan
      screenSpacePanning
    />
  );
}

function AmbientGlowParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 140;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12 + 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#38bdf8"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Scene({
  activeSection,
  onOpenProject,
  onOpenSkillModal,
  onOpenContact,
  onFocusMonitor,
  onFocusPhone,
  onExpandScreen,
}: SceneProps) {
  const [isLightOn, setIsLightOn] = useState(true);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        backgroundColor: isLightOn ? "#080711" : "#030206",
      }}
    >
      <Canvas
        shadows
        camera={{ position: [-0.5, 3.55, 14.2], fov: 46 }}
        dpr={[1, 2]}
      >
        {/* Local HDRI Environment map for metallic & glass specular highlights (0 network latency) */}
        <Environment files="/hdri/night.hdr" />

        <ambientLight intensity={isLightOn ? 0.45 : 0.15} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={isLightOn ? 1.8 : 0.3}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
        />

        <pointLight position={[0, 5, 1]} color="#ffffff" intensity={isLightOn ? 24 : 4} distance={22} />
        <pointLight position={[-8, 3.5, 2]} color="#ffffff" intensity={isLightOn ? 14 : 3} distance={20} />
        <pointLight position={[8, 3.5, 2]} color="#ffffff" intensity={isLightOn ? 14 : 3} distance={20} />

        <CameraRig activeSection={activeSection} />

        {/* Ambient Contact Shadows under all room objects */}
        <ContactShadows
          position={[0, -2.19, 0]}
          opacity={0.65}
          scale={38}
          blur={1.6}
          far={8}
          color="#000000"
        />

        <RoomEnvironment
          isLightOn={isLightOn}
          onToggleLight={() => setIsLightOn((prev) => !prev)}
        />
        <TripleMonitorsDesk
          activeSection={activeSection}
          onFocusMonitor={onFocusMonitor}
          onFocusPhone={onFocusPhone}
          onExpand={onExpandScreen}
        />

        <HolographicSkillsBoard onOpenSkillModal={onOpenSkillModal} />
        <HolographicProjectsBoard onOpenProject={onOpenProject} />

        <FurnitureCorners onOpenContact={onOpenContact} />

        <AmbientGlowParticles />

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.45}
            luminanceSmoothing={0.8}
            intensity={1.2}
          />
          <Vignette offset={0.15} darkness={0.65} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
