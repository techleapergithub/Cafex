import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ModelKey } from '../../data/catalog';

interface ThreeModelSceneProps {
  modelKey: ModelKey;
  modelUrl: string;
  reducedMotion: boolean;
  exploded?: boolean;
  isHero?: boolean;
  scrollProgress?: number;
}

const EXPLODE_OFFSETS: Record<string, Record<string, number>> = {
  sandwich: {
    layer_bottom_bread: -0.58,
    layer_sauce_bottom: -0.38,
    layer_lettuce: -0.18,
    layer_tomato: 0.04,
    layer_cheese: 0.28,
    layer_sauce_top: 0.48,
    layer_top_bread: 0.72,
  },
  burger: {
    layer_bottom_bun: -0.6,
    layer_sauce: -0.38,
    layer_lettuce: -0.2,
    layer_patty: 0.02,
    layer_cheese: 0.25,
    layer_tomato: 0.46,
    layer_top_bun: 0.7,
  },
};

const BASE_LAYER_Y: Record<string, Record<string, number>> = {
  sandwich: {
    layer_bottom_bread: -0.34,
    layer_sauce_bottom: -0.21,
    layer_lettuce: -0.12,
    layer_tomato: -0.01,
    layer_cheese: 0.09,
    layer_sauce_top: 0.17,
    layer_top_bread: 0.31,
  },
  burger: {
    layer_bottom_bun: -0.38,
    layer_sauce: -0.24,
    layer_lettuce: -0.16,
    layer_patty: -0.02,
    layer_cheese: 0.11,
    layer_tomato: 0.19,
    layer_top_bun: 0.25,
  },
};

const SteamWisps: React.FC<{ active: boolean; yStart: number }> = ({ active, yStart }) => {
  const groupRef = useRef<THREE.Group>(null);
  const puffs = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        x: Math.sin(i * 1.4) * 0.18,
        z: Math.cos(i * 1.1) * 0.16,
        phase: i * 0.9,
        scale: 0.08 + (i % 3) * 0.03,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!active || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const p = puffs[idx];
      const progress = ((t * 0.28 + p.phase * 0.17) % 1);
      child.position.y = yStart + progress * 0.95;
      child.position.x = p.x + Math.sin(t * 1.4 + p.phase) * 0.07;
      child.position.z = p.z + Math.cos(t * 1.2 + p.phase) * 0.06;
      const s = p.scale * (0.7 + progress * 1.4);
      child.scale.set(s, s * 1.4, s);
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.opacity = Math.sin(progress * Math.PI) * 0.22;
      }
    });
  });

  if (!active) return null;

  return (
    <group ref={groupRef}>
      {puffs.map((p, idx) => (
        <mesh key={idx} position={[p.x, yStart, p.z]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial
            color="#FFFDF9"
            transparent
            opacity={0.18}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
};

const HeroFloatingAccents: React.FC<{ active: boolean }> = ({ active }) => {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!active || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.14;
    groupRef.current.children.forEach((child, idx) => {
      child.position.y += Math.sin(t * 1.6 + idx) * 0.0012;
      child.rotation.x = t * 0.35 + idx;
      child.rotation.z = t * 0.22 + idx;
    });
  });

  const accents = useMemo(
    () => [
      { pos: [-1.42, 0.72, 0.35] as [number, number, number], color: '#D8A267', scale: [0.11, 0.06, 0.11] as [number, number, number] },
      { pos: [1.45, -0.15, -0.35] as [number, number, number], color: '#4B2D1E', scale: [0.09, 0.05, 0.07] as [number, number, number] },
      { pos: [-1.18, -0.25, -0.75] as [number, number, number], color: '#C88A4A', scale: [0.08, 0.08, 0.08] as [number, number, number] },
      { pos: [1.22, 0.92, 0.45] as [number, number, number], color: '#593B2C', scale: [0.09, 0.05, 0.07] as [number, number, number] },
    ],
    []
  );

  return (
    <group ref={groupRef}>
      {accents.map((item, idx) => (
        <mesh key={idx} position={item.pos} scale={item.scale} castShadow>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={item.color} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
};

const LoadedGLBModel: React.FC<{
  modelKey: ModelKey;
  modelUrl: string;
  reducedMotion: boolean;
  exploded: boolean;
  isHero: boolean;
  scrollProgress: number;
}> = ({ modelKey, modelUrl, reducedMotion, exploded, isHero, scrollProgress }) => {
  const { scene } = useGLTF(modelUrl);
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  const wrapperRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!wrapperRef.current) return;
    const t = clock.getElapsedTime();

    if (!reducedMotion) {
      // Gentle slow rotation + mouse parallax + scroll tilt
      const targetRotY = (isHero ? t * 0.24 : t * 0.18) + pointer.x * 0.28;
      const targetRotX = 0.16 + pointer.y * -0.14 + scrollProgress * 0.18;
      wrapperRef.current.rotation.y = THREE.MathUtils.lerp(
        wrapperRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
      wrapperRef.current.rotation.x = THREE.MathUtils.lerp(
        wrapperRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );
    }

    // Exploded view interpolation for sandwich & burger
    const explodeOffsets = EXPLODE_OFFSETS[modelKey];
    const baseYMap = BASE_LAYER_Y[modelKey];
    if (explodeOffsets && baseYMap) {
      clonedScene.traverse((child) => {
        if (child.name && child.name in baseYMap) {
          const base = baseYMap[child.name];
          const target = exploded ? base + explodeOffsets[child.name] : base;
          child.position.y = THREE.MathUtils.lerp(
            child.position.y,
            target,
            reducedMotion ? 1 : Math.min(1, delta * 6)
          );
        }
      });
    }
  });

  const scale = isHero ? 1.18 : modelKey === 'fries' ? 1.08 : 1.05;

  return (
    <group ref={wrapperRef} scale={scale} position={[0, isHero ? -0.15 : -0.08, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.14}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <primitive object={clonedScene} />
        {(modelKey === 'coffee' || modelKey === 'momos') && (
          <SteamWisps active={!reducedMotion} yStart={modelKey === 'coffee' ? 0.56 : 0.12} />
        )}
        {isHero && <HeroFloatingAccents active={!reducedMotion} />}
      </Float>
    </group>
  );
};

export const ThreeModelScene: React.FC<ThreeModelSceneProps> = ({
  modelKey,
  modelUrl,
  reducedMotion,
  exploded = false,
  isHero = false,
  scrollProgress = 0,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.45, 3.85], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.75} color="#FFFDF9" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.55}
        color="#FFF5E6"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 3, -3]} intensity={0.6} color="#C88A4A" />
      <spotLight position={[0, 5, 2]} intensity={0.45} angle={0.5} penumbra={0.8} />

      <Environment preset="apartment" />

      <LoadedGLBModel
        modelKey={modelKey}
        modelUrl={modelUrl}
        reducedMotion={reducedMotion}
        exploded={exploded}
        isHero={isHero}
        scrollProgress={scrollProgress}
      />

      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.34}
        scale={5.2}
        blur={2.4}
        far={3}
        color="#211A16"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
};

export default ThreeModelScene;
