import { useMemo } from "react";
import { RoundedBox, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function ModernSofaModel({ onClick }: { onClick: () => void }) {
  const { scene } = useGLTF("/models/sofa.glb");

  const sofaScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        const meshName = child.name;

        // Cushions and accent throw pillows matching Room_Portfolio-rmain (cyan/teal blue)
        if (meshName === "Object_2" || meshName === "Object_4") {
          child.material.color.set("#0284c7");
        } else if (meshName === "Object_3") {
          child.material.color.set("#38bdf8");
        } else {
          child.material.color.set("#ffffff");
        }
        if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material.needsUpdate = true;
      }
    });
    return cloned;
  }, [scene]);

  return (
    <group onClick={onClick} position={[-1.2, -2.15, -0.4]}>
      <primitive object={sofaScene} scale={[3.2, 3.2, 3.2]} />
    </group>
  );
}

function TeapoyModel() {
  const { scene } = useGLTF("/models/teapoy.glb");

  const teapoyScene = useMemo(() => {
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
      object={teapoyScene}
      position={[-1.2, -0.80, 3.4]}
      rotation={[0, Math.PI / 2, 0]}
      scale={[0.72, 0.72, 0.72]}
    />
  );
}

useGLTF.preload("/models/sofa.glb");
useGLTF.preload("/models/teapoy.glb");

function TepoyCarpetModel() {
  const { scene } = useGLTF("/models/tepoy_carpet.glb");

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
      position={[-1.2, -2.28, 3.4]}
      rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      scale={[0.010, 0.010, 0.010]}
    />
  );
}

useGLTF.preload("/models/tepoy_carpet.glb");

function CabinetFlowerVase() {
  const { scene } = useGLTF("/models/lavender_vase.glb");

  const greenPetalTexture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load("/textures/lavender_petals_green.png");
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    return tex;
  }, []);

  const vaseScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();

        const matName = (child.material.name || "").toLowerCase();
        if (matName.includes("surface3")) {
          // Recolor lavender flower petals to lush botanical green
          child.material.map = greenPetalTexture;
          child.material.color = new THREE.Color("#ffffff");
        } else if (child.material.map) {
          child.material.map.colorSpace = THREE.SRGBColorSpace;
        }

        child.material.roughness = Math.min(child.material.roughness ?? 0.5, 0.6);
        child.material.needsUpdate = true;
      }
    });
    return cloned;
  }, [scene, greenPetalTexture]);

  return (
    <primitive
      object={vaseScene}
      position={[-0.85, 1.20, 0]}
      rotation={[0, 0.4, 0]}
      scale={[0.65, 0.65, 0.65]}
    />
  );
}

useGLTF.preload("/models/lavender_vase.glb");

function CabinetCuteBunny() {
  const { scene } = useGLTF("/models/cute_bunny.glb");

  const bunnyScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh && child.material) {
        const material = (child.material as THREE.MeshStandardMaterial).clone();
        if (material.map) {
          material.map.colorSpace = THREE.SRGBColorSpace;
        }
        child.material = material;
        child.castShadow = true;
        child.receiveShadow = true;
        material.needsUpdate = true;
      }
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    cloned.position.set(-center.x, -box.min.y, -center.z);

    return cloned;
  }, [scene]);

  return (
    <group position={[0.85, 0.55, 0]} rotation={[0, -0.35, 0]} scale={[0.11, 0.11, 0.11]}>
      <primitive object={bunnyScene} />
    </group>
  );
}

useGLTF.preload("/models/cute_bunny.glb");

interface FurnitureCornersProps {
  onOpenContact: () => void;
}

export function FurnitureCorners({ onOpenContact }: FurnitureCornersProps) {
  return (
    <group>
      {/* ========================================================================= */}
      {/* 1. RIGHT LOUNGE: DOWNLOADED WHITE 3D SOFA & 3D TEAPOY / CENTRE TABLE */}
      {/* ========================================================================= */}
      <group position={[9.8, -0.4, 5.5]} rotation={[0, -Math.PI / 2, 0]} scale={[0.78, 0.78, 0.78]}>
        {/* Real White 3D Sofa Model */}
        <ModernSofaModel onClick={onOpenContact} />

        {/* Real 3D Tepoy Luxury Carpet Model from D:\Personal-Projects\New folder\tepoy carpet */}
        <TepoyCarpetModel />

        {/* Downloaded 3D Teapoy / Centre Table resting directly on top of rug */}
        <TeapoyModel />
      </group>

      {/* ========================================================================= */}
      {/* 2. FRONT WALL: COMPACT LOW WHITE 2-TIER CABINET BOX WITH BLUEPRINTS & VASE */}
      {/* ========================================================================= */}
      <group position={[11.8, -1.2, -4.9]} rotation={[0, 0, 0]}>
        {/* Compact Low White 2-Tier Cabinet Box */}
        <RoundedBox args={[3.4, 1.1, 0.9]} radius={0.06}>
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </RoundedBox>

        {/* Shelf Divider Partition */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.2, 0.06, 0.8]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>

        {/* Black Binder Books inside Shelf */}
        {[-0.8, 0.0].map((x, idx) => (
          <group key={idx} position={[x, -0.25, 0]}>
            {["#0f172a", "#1e293b", "#334155"].map((col, bIdx) => (
              <mesh key={bIdx} position={[bIdx * 0.16, 0, 0]}>
                <boxGeometry args={[0.14, 0.42, 0.65]} />
                <meshStandardMaterial color={col} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Real 3D Flower Vase from project models on top of Cabinet Box (Left Side) */}
        <CabinetFlowerVase />

        {/* Cute Bunny 3D Model on top of Cabinet Box (Right Side, non-interactive) */}
        <CabinetCuteBunny />
      </group>
    </group>
  );
}
