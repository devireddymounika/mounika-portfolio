import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, useGLTF, useTexture, useVideoTexture, Html, shaderMaterial } from "@react-three/drei";
import { Select } from "@react-three/postprocessing";
import gsap from "gsap";
import * as THREE from "three";
import InnerPortfolio from "../components/InnerPortfolio";

// =========================================================================
// 1. CUSTOM SHADER MATERIAL (BAKED DAY / NIGHT WITH DYNAMIC LIGHT EMISSION)
// =========================================================================
const RoomShaderMaterial = shaderMaterial(
  {
    nbakedm: new THREE.Texture(),
    dbakedm: new THREE.Texture(),
    lightMapm: new THREE.Texture(),
    NightMix: 0,
    lightBoardColor: new THREE.Color("#ff2d88"),
    lightBoardStrength: 1.35,
    lightPcColor: new THREE.Color("#4b7eff"),
    lightPcStrength: 1.2,
    lightDeskColor: new THREE.Color("#ff7236"),
    lightDeskStrength: 1.55,
  },
  // Vertex Shader
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment Shader
  `
    uniform sampler2D nbakedm;
    uniform sampler2D dbakedm;
    uniform sampler2D lightMapm;
    uniform float NightMix;

    uniform vec3 lightBoardColor;
    uniform float lightBoardStrength;

    uniform vec3 lightPcColor;
    uniform float lightPcStrength;

    uniform vec3 lightDeskColor;
    uniform float lightDeskStrength;

    varying vec2 vUv;

    float blendLighten(float base, float blend) {
      return max(blend, base);
    }

    vec3 blendLighten(vec3 base, vec3 blend) {
      return vec3(blendLighten(base.r, blend.r), blendLighten(base.g, blend.g), blendLighten(base.b, blend.b));
    }

    vec3 blendLighten(vec3 base, vec3 blend, float opacity) {
      return (blendLighten(base, blend) * opacity + base * (1.0 - opacity));
    }

    void main() {
      vec3 bakedNightColor = texture2D(nbakedm, vUv).rgb;
      vec3 bakedDayColor = texture2D(dbakedm, vUv).rgb;
      vec3 bakedColor = mix(bakedDayColor, bakedNightColor, NightMix);
      vec3 lightMapColor = texture2D(lightMapm, vUv).rgb;

      float boardLightS = lightMapColor.r * lightBoardStrength;
      bakedColor = blendLighten(bakedColor, lightBoardColor, boardLightS);

      float deskLightS = lightMapColor.g * lightDeskStrength;
      bakedColor = blendLighten(bakedColor, lightDeskColor, deskLightS);

      float pcLightS = lightMapColor.b * lightPcStrength;
      bakedColor = blendLighten(bakedColor, lightPcColor, pcLightS);

      gl_FragColor = vec4(bakedColor, 1.0);

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
);

interface RoomModelProps {
  activeSection: string;
  onFocusMonitor: () => void;
  onFocusPhone: () => void;
  onFocusHome: () => void;
  onFocusDisplayBoard?: () => void;
  onFocusLaptop?: () => void;
  onFocusTv?: () => void;
  onExpandScreen?: () => void;
  onToggleLight?: () => void;
}

export const RoomModel = React.memo(function RoomModel({
  activeSection,
  onFocusMonitor,
  onFocusPhone,
  onFocusHome,
  onFocusDisplayBoard,
  onFocusLaptop,
  onFocusTv,
  onExpandScreen,
}: RoomModelProps) {
  const [toggle, setToggle] = useState(0);

  // Load 3D Models
  const roomModel = useGLTF("/assets/RoomModel.glb") as any;
  const chair = useGLTF("/assets/chairtopDraco.glb") as any;
  const clock = useGLTF("/assets/clock.glb") as any;

  // Load Baked Textures for Room Furniture & Shelves
  const dBaked = useTexture("/assets/bakedTextureDaycmp.webp");
  dBaked.flipY = false;
  dBaked.magFilter = THREE.LinearFilter;
  dBaked.minFilter = THREE.NearestFilter;
  dBaked.generateMipmaps = false;

  const nBaked = useTexture("/assets/roomTextureNightcmp.webp");
  nBaked.flipY = false;
  nBaked.magFilter = THREE.LinearFilter;
  nBaked.minFilter = THREE.NearestFilter;
  nBaked.generateMipmaps = false;

  const lightMap = useTexture("/assets/roomTextureLightMapcmp.webp");
  lightMap.flipY = false;
  lightMap.magFilter = THREE.LinearFilter;
  lightMap.minFilter = THREE.NearestFilter;
  lightMap.generateMipmaps = false;

  // Notice Board Textures
  const dBakeddisp = useTexture("/assets/boardBakedDcmp.webp");
  dBakeddisp.flipY = false;
  dBakeddisp.magFilter = THREE.LinearFilter;
  dBakeddisp.minFilter = THREE.NearestFilter;
  dBakeddisp.generateMipmaps = false;

  const nBakeddisp = useTexture("/assets/boardBakedNcmp.webp");
  nBakeddisp.flipY = false;
  nBakeddisp.magFilter = THREE.LinearFilter;
  nBakeddisp.minFilter = THREE.NearestFilter;
  nBakeddisp.generateMipmaps = false;

  const lightMapdisp = useTexture("/assets/boardBakedLMAPcmp.webp");
  lightMapdisp.flipY = false;
  lightMapdisp.magFilter = THREE.LinearFilter;
  lightMapdisp.minFilter = THREE.NearestFilter;
  lightMapdisp.generateMipmaps = false;

  // Photo Frame Textures
  const dayFrame = useTexture("/assets/bakeFrameDaycmp.webp");
  dayFrame.flipY = false;
  dayFrame.magFilter = THREE.LinearFilter;
  dayFrame.minFilter = THREE.NearestFilter;
  dayFrame.generateMipmaps = false;

  const nightFrame = useTexture("/assets/bakeFrameNightcmp.webp");
  nightFrame.flipY = false;
  nightFrame.magFilter = THREE.LinearFilter;
  nightFrame.minFilter = THREE.NearestFilter;
  nightFrame.generateMipmaps = false;

  const lightMapFrame = useTexture("/assets/bakeFrameLightMapcmp.webp");
  lightMapFrame.flipY = false;
  lightMapFrame.magFilter = THREE.LinearFilter;
  lightMapFrame.minFilter = THREE.NearestFilter;
  lightMapFrame.generateMipmaps = false;

  // Video / Screen Textures
  const desktopWallpaper = useVideoTexture("/assets/desktopWallpaper.mp4", {
    loop: true,
    muted: true,
    start: true,
  });
  const tvWallpaper = useVideoTexture("/assets/marioWallpaper.mp4", {
    loop: true,
    muted: true,
    start: true,
  });
  const smartphoneWallpaper = useTexture("/assets/smartphoneWallpaper.webp");

  // Create Shader Materials
  const furMat = useMemo(() => {
    const mat = new RoomShaderMaterial();
    mat.uniforms.dbakedm.value = dBaked;
    mat.uniforms.nbakedm.value = nBaked;
    mat.uniforms.lightMapm.value = lightMap;
    mat.uniforms.NightMix.value = 0;
    mat.uniforms.lightBoardColor.value = new THREE.Color("#ff2d88");
    mat.uniforms.lightBoardStrength.value = 1.35;
    mat.uniforms.lightPcColor.value = new THREE.Color("#4b7eff");
    mat.uniforms.lightPcStrength.value = 1.2;
    mat.uniforms.lightDeskColor.value = new THREE.Color("#ff7236");
    mat.uniforms.lightDeskStrength.value = 1.55;
    return mat;
  }, [dBaked, nBaked, lightMap]);

  const shelfMat = useMemo(() => {
    const mat = new RoomShaderMaterial();
    mat.uniforms.dbakedm.value = dBaked;
    mat.uniforms.nbakedm.value = nBaked;
    mat.uniforms.lightMapm.value = lightMap;
    mat.uniforms.NightMix.value = 0;
    return mat;
  }, [dBaked, nBaked, lightMap]);

  const chairMat = useMemo(() => {
    const mat = new RoomShaderMaterial();
    mat.uniforms.dbakedm.value = dBaked;
    mat.uniforms.nbakedm.value = nBaked;
    mat.uniforms.lightMapm.value = lightMap;
    mat.uniforms.NightMix.value = 0;
    return mat;
  }, [dBaked, nBaked, lightMap]);

  const dispMat = useMemo(() => {
    const mat = new RoomShaderMaterial();
    mat.uniforms.dbakedm.value = dBakeddisp;
    mat.uniforms.nbakedm.value = nBakeddisp;
    mat.uniforms.lightMapm.value = lightMapdisp;
    mat.uniforms.NightMix.value = 0;
    mat.uniforms.lightBoardStrength.value = 0;
    mat.uniforms.lightPcStrength.value = 0;
    mat.uniforms.lightDeskStrength.value = 0;
    return mat;
  }, [dBakeddisp, nBakeddisp, lightMapdisp]);

  const frameMat = useMemo(() => {
    const mat = new RoomShaderMaterial();
    mat.uniforms.dbakedm.value = dayFrame;
    mat.uniforms.nbakedm.value = nightFrame;
    mat.uniforms.lightMapm.value = lightMapFrame;
    mat.uniforms.NightMix.value = 0;
    return mat;
  }, [dayFrame, nightFrame, lightMapFrame]);

  // Smooth GSAP Night/Day Blend
  useEffect(() => {
    const nightMix = toggle ? 1 : 0;
    gsap.to(furMat.uniforms.NightMix, { value: nightMix, duration: 1.2 });
    gsap.to(shelfMat.uniforms.NightMix, { value: nightMix, duration: 1.2 });
    gsap.to(chairMat.uniforms.NightMix, { value: nightMix, duration: 1.2 });
    gsap.to(dispMat.uniforms.NightMix, { value: nightMix, duration: 1.2 });
    gsap.to(frameMat.uniforms.NightMix, { value: nightMix, duration: 1.2 });
  }, [toggle, furMat, shelfMat, chairMat, dispMat, frameMat]);

  // Chair Rotation Animation
  const chairTopRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock: c }) => {
    if (chairTopRef.current) {
      chairTopRef.current.rotation.y = Math.sin(c.getElapsedTime() * 0.3);
    }
  });

  // Clock Hands Animation
  const hourRef = useRef<THREE.Mesh>(null);
  const minuteRef = useRef<THREE.Mesh>(null);
  const secondRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();
    const smoothSeconds = seconds + milliseconds / 1000;
    const smoothMinutes = minutes + smoothSeconds / 60;
    const smoothHours = hours + smoothMinutes / 60;

    if (secondRef.current) {
      secondRef.current.rotation.z = THREE.MathUtils.degToRad(6 * smoothSeconds);
    }
    if (minuteRef.current) {
      minuteRef.current.rotation.z = THREE.MathUtils.degToRad(6 * smoothMinutes);
    }
    if (hourRef.current) {
      hourRef.current.rotation.z = THREE.MathUtils.degToRad(30 * smoothHours);
    }
  });

  // Hover States for White Glowing Edge Outline
  const [hovered, setHovered] = useState(false);
  const [hoveredMonitor, setHoveredMonitor] = useState(false);
  const [hoveredSmartphone, setHoveredSmartphone] = useState(false);
  const [hoveredLaptop, setHoveredLaptop] = useState(false);
  const [hoveredTv, setHoveredTv] = useState(false);
  const [hoveredBoard, setHoveredBoard] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
  }, [hovered]);

  const onPointerOver = useCallback(() => setHovered(true), []);
  const onPointerOut = useCallback(() => {
    setHovered(false);
    setHoveredMonitor(false);
    setHoveredSmartphone(false);
    setHoveredLaptop(false);
    setHoveredTv(false);
    setHoveredBoard(false);
  }, []);

  // Window Color (Day warm golden sun / Night cool moon blue)
  const windowColor: [number, number, number] = !toggle ? [2, 0.8, 0.5] : [0.6, 0.8, 3];

  const isDesktopZoomed =
    activeSection === "monitor" ||
    activeSection === "projects" ||
    activeSection === "about" ||
    activeSection === "skills" ||
    activeSection === "experience" ||
    activeSection === "education";

  const isPhoneZoomed = activeSection === "phone";

  return (
    <group>
      <Center>
        {/* ========================================================================= */}
        {/* 1. MAIN ROOM FURNITURE MESH: WALLS (CREAM LEFT, CRIMSON RIGHT), FLOOR, BED, DESK */}
        {/* ========================================================================= */}
        <mesh
          geometry={roomModel.nodes.roomFurniture.geometry}
          position={roomModel.nodes.roomFurniture.position}
          rotation={roomModel.nodes.roomFurniture.rotation}
          material={furMat}
          onClick={activeSection !== "home" ? onFocusHome : undefined}
        />

        {/* ========================================================================= */}
        {/* 2. FLOATING WALL SHELVES WITH BOOKS, CUBE, POKEBALL, PLANT & CUP          */}
        {/* ========================================================================= */}
        <mesh
          geometry={roomModel.nodes.deskShelfStuf.geometry}
          position={roomModel.nodes.deskShelfStuf.position}
          rotation={roomModel.nodes.deskShelfStuf.rotation}
          material={shelfMat}
          onClick={activeSection !== "home" ? onFocusHome : undefined}
        />

        {/* ========================================================================= */}
        {/* 3. ROTATING GAMING CHAIR TOP                                              */}
        {/* ========================================================================= */}
        <mesh
          ref={chairTopRef}
          geometry={chair.nodes.chairTop.geometry}
          position={chair.nodes.chairTop.position}
          rotation={chair.nodes.chairTop.rotation}
          material={chairMat}
          onClick={activeSection !== "home" ? onFocusHome : undefined}
        />

        {/* ========================================================================= */}
        {/* 4. PHOTO FRAME ON DESK                                                    */}
        {/* ========================================================================= */}
        <mesh
          geometry={roomModel.nodes.frame.geometry}
          position={roomModel.nodes.frame.position}
          rotation={roomModel.nodes.frame.rotation}
          material={frameMat}
        />

        {/* ========================================================================= */}
        {/* 5. 3-PANEL FRENCH WINDOW WITH BRIGHT WARM SUNLIGHT BEAM                   */}
        {/* ========================================================================= */}
        <mesh
          geometry={roomModel.nodes.window.geometry}
          position={roomModel.nodes.window.position}
          rotation={roomModel.nodes.window.rotation}
        >
          <meshBasicMaterial toneMapped={false} color={windowColor} />
        </mesh>

        {/* ========================================================================= */}
        {/* 6. PHOTO DISPLAY NOTICE BOARD WITH PINK NEON BACKLIGHT GLOW               */}
        {/* ========================================================================= */}
        <mesh
          geometry={roomModel.nodes.dispItem.geometry}
          position={roomModel.nodes.dispItem.position}
          rotation={roomModel.nodes.dispItem.rotation}
          material={dispMat}
          onClick={onFocusDisplayBoard}
          onPointerOver={() => {
            onPointerOver();
            setHoveredBoard(true);
          }}
          onPointerOut={() => {
            onPointerOut();
            setHoveredBoard(false);
          }}
        />

        {/* Notice Board Ropes */}
        <mesh
          geometry={roomModel.nodes.rope.geometry}
          position={roomModel.nodes.rope.position}
          rotation={roomModel.nodes.rope.rotation}
        >
          <meshBasicMaterial color="#160000" />
        </mesh>

        {/* Interactive Notice Board Items */}
        <Select enabled={hoveredBoard}>
          <mesh
            geometry={roomModel.nodes.desktop.geometry}
            position={roomModel.nodes.desktop.position}
            rotation={roomModel.nodes.desktop.rotation}
            material={dispMat}
            onClick={onFocusMonitor}
          />
          <mesh
            geometry={roomModel.nodes.smartphone.geometry}
            position={roomModel.nodes.smartphone.position}
            rotation={roomModel.nodes.smartphone.rotation}
            material={dispMat}
            onClick={onFocusPhone}
          />
          <mesh
            geometry={roomModel.nodes.home.geometry}
            position={roomModel.nodes.home.position}
            rotation={roomModel.nodes.home.rotation}
            material={dispMat}
            onClick={onFocusHome}
          />
        </Select>

        {/* ========================================================================= */}
        {/* 7. REAL-TIME RUNNING WALL CLOCK ON THE CREAM WALL                          */}
        {/* ========================================================================= */}
        <mesh
          geometry={clock.nodes.clockMinute.geometry}
          position={clock.nodes.clockMinute.position}
          ref={minuteRef}
        >
          <meshBasicMaterial color="#000000" />
        </mesh>
        <mesh
          geometry={clock.nodes.clockSecond.geometry}
          position={clock.nodes.clockSecond.position}
          ref={secondRef}
        >
          <meshBasicMaterial color="#ef4444" />
        </mesh>
        <mesh
          geometry={clock.nodes.clockHour.geometry}
          position={clock.nodes.clockHour.position}
          ref={hourRef}
        >
          <meshBasicMaterial color="#000000" />
        </mesh>

        {/* ========================================================================= */}
        {/* 8. INTERACTIVE DAY / NIGHT LIGHT SWITCH ON THE FLOOR                      */}
        {/* ========================================================================= */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            setToggle((prev) => (prev === 0 ? 1 : 0));
          }}
          onPointerOver={onPointerOver}
          onPointerOut={onPointerOut}
        >
          <mesh
            geometry={roomModel.nodes.Sphere.geometry}
            position={roomModel.nodes.Sphere.position}
            rotation={roomModel.nodes.Sphere.rotation}
          >
            <meshBasicMaterial color={toggle ? "#38bdf8" : "#ffffff"} />
          </mesh>
          <mesh
            geometry={roomModel.nodes.switchBound.geometry}
            position={roomModel.nodes.switchBound.position}
            rotation={roomModel.nodes.switchBound.rotation}
          >
            <meshBasicMaterial color="#131313" />
          </mesh>
        </group>

        {/* ========================================================================= */}
        {/* 9. DESKTOP CURVED MONITOR (VIDEO WALLPAPER + WHITE OUTLINE + INNER PORTFOLIO)*/}
        {/* ========================================================================= */}
        <Select enabled={hoveredMonitor}>
          <mesh
            geometry={roomModel.nodes.monitor.geometry}
            position={roomModel.nodes.monitor.position}
            rotation={roomModel.nodes.monitor.rotation}
            onClick={(e) => {
              e.stopPropagation();
              onFocusMonitor();
              setHoveredMonitor(false);
              onPointerOut();
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onPointerOver();
              setHoveredMonitor(true);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              onPointerOut();
              setHoveredMonitor(false);
            }}
          >
            <meshBasicMaterial map={desktopWallpaper} toneMapped={false} />
          </mesh>
        </Select>

        {/* Embedded Desktop Screen during Zoom */}
        {isDesktopZoomed && (
          <Html
            rotation-y={Math.PI}
            transform
            wrapperClass="htmlScreen"
            distanceFactor={0.52}
            occlude="blending"
            position={[2.125, 3.03, 3.69]}
            zIndexRange={[2, 1]}
          >
            <div
              style={{
                width: "1511px",
                height: "852px",
                background: "#0f172a",
                borderRadius: "8px",
                overflow: "hidden",
                pointerEvents: "auto",
                userSelect: "auto",
              }}
            >
              <InnerPortfolio
                mode="desktop"
                onExit={() => {
                  document.body.style.cursor = "auto";
                  onFocusHome();
                }}
                onExpand={onExpandScreen}
              />
            </div>
          </Html>
        )}

        {/* ========================================================================= */}
        {/* 10. SMARTPHONE ON DESK (WALLPAPER + WHITE OUTLINE + INNER MOBILE PORTFOLIO) */}
        {/* ========================================================================= */}
        <Select enabled={hoveredSmartphone}>
          <mesh
            geometry={roomModel.nodes.smartphoneDisp.geometry}
            position={roomModel.nodes.smartphoneDisp.position}
            rotation={roomModel.nodes.smartphoneDisp.rotation}
            onClick={(e) => {
              e.stopPropagation();
              onFocusPhone();
              setHoveredSmartphone(false);
              onPointerOut();
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onPointerOver();
              setHoveredSmartphone(true);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              onPointerOut();
              setHoveredSmartphone(false);
            }}
          >
            <meshBasicMaterial map={smartphoneWallpaper} toneMapped={false} />
          </mesh>
        </Select>

        {/* Embedded Smartphone Screen during Zoom */}
        {isPhoneZoomed && (
          <Html
            occlude="blending"
            rotation-y={Math.PI}
            rotation-x={Math.PI / 2}
            rotation-z={-Math.PI / 6}
            transform
            wrapperClass="htmlPhoneScreen"
            distanceFactor={0.285}
            position={[1.6395, 1.125, -1.373]}
            zIndexRange={[2, 1]}
          >
            <div
              style={{
                width: "392px",
                height: "809px",
                background: "#0f172a",
                borderRadius: "22px",
                overflow: "hidden",
                boxShadow: "0 0 25px rgba(0,0,0,0.9)",
                pointerEvents: "auto",
                userSelect: "auto",
              }}
            >
              <InnerPortfolio
                mode="mobile"
                onExit={() => {
                  document.body.style.cursor = "auto";
                  onFocusHome();
                }}
                onExpand={onExpandScreen}
              />
            </div>
          </Html>
        )}

        {/* ========================================================================= */}
        {/* 11. TV DISPLAY (MARIO WALLPAPER VIDEO) & LAPTOP                           */}
        {/* ========================================================================= */}
        <Select enabled={hoveredTv}>
          <mesh
            geometry={roomModel.nodes.tvdisplay.geometry}
            position={roomModel.nodes.tvdisplay.position}
            rotation={roomModel.nodes.tvdisplay.rotation}
            onClick={(e) => {
              e.stopPropagation();
              onFocusTv?.();
            }}
            onPointerOver={() => {
              onPointerOver();
              setHoveredTv(true);
            }}
            onPointerOut={() => {
              onPointerOut();
              setHoveredTv(false);
            }}
          >
            <meshBasicMaterial map={tvWallpaper} toneMapped={false} />
          </mesh>
        </Select>

        <Select enabled={hoveredLaptop}>
          <mesh
            geometry={roomModel.nodes.laptop.geometry}
            position={roomModel.nodes.laptop.position}
            rotation={roomModel.nodes.laptop.rotation}
            onClick={(e) => {
              e.stopPropagation();
              onFocusLaptop?.();
            }}
            onPointerOver={() => {
              onPointerOver();
              setHoveredLaptop(true);
            }}
            onPointerOut={() => {
              onPointerOut();
              setHoveredLaptop(false);
            }}
          >
            <meshBasicMaterial color="#1a1c26" toneMapped={false} />
          </mesh>
        </Select>
      </Center>
    </group>
  );
});

// Preloads
useGLTF.preload("/assets/RoomModel.glb");
useGLTF.preload("/assets/chairtopDraco.glb");
useGLTF.preload("/assets/clock.glb");
useTexture.preload("/assets/bakedTextureDaycmp.webp");
useTexture.preload("/assets/roomTextureNightcmp.webp");
useTexture.preload("/assets/roomTextureLightMapcmp.webp");
useTexture.preload("/assets/boardBakedDcmp.webp");
useTexture.preload("/assets/boardBakedNcmp.webp");
useTexture.preload("/assets/boardBakedLMAPcmp.webp");
useTexture.preload("/assets/bakeFrameDaycmp.webp");
useTexture.preload("/assets/bakeFrameNightcmp.webp");
useTexture.preload("/assets/bakeFrameLightMapcmp.webp");
useTexture.preload("/assets/smartphoneWallpaper.webp");
