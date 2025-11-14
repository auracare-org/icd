"use client";

import { Canvas, ThreeEvent, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stage, useCursor } from "@react-three/drei";
import { useMemo, useRef, useState, useCallback } from "react";
import { Color, Mesh, MeshStandardMaterial, Object3D } from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { inferRegionFromPoint } from "@/lib/regionMath";
import { useBodyStore } from "@/store/bodyStore";

type Sex = "male" | "female";

export function BodyCanvas() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.1, 2.9], fov: 32 }}
      className="h-[540px] w-full rounded-[32px] bg-[#e8eefc]"
    >
      <color attach="background" args={["#eef2ff"]} />
      <ambientLight intensity={0.7} />
      <spotLight
        position={[4, 6, 5]}
        angle={0.35}
        penumbra={0.6}
        castShadow
        intensity={1.1}
      />
      <spotLight position={[-5, 6, -5]} angle={0.4} intensity={0.6} />
      <Stage adjustCamera={false} intensity={0.4} environment="apartment" />
      <BodyModel sex="female" position={[-0.6, 0, 0]} tint="#9b8bff" />
      <BodyModel sex="male" position={[0.6, 0, 0]} tint="#4a6bff" />
      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.8}
        enableZoom={false}
      />
    </Canvas>
  );
}

type BodyModelProps = {
  sex: Sex;
  position: [number, number, number];
  tint: string;
};

const MODEL_SCALE = 0.001;

function BodyModel({ sex, position, tint }: BodyModelProps) {
  const groupRef = useRef<Object3D>(null);
  const raw = useLoader(OBJLoader, "/models/skin.obj");
  const [hovered, setHovered] = useState(false);
  const setHoverRegion = useBodyStore((state) => state.setHoverRegion);
  const selectRegion = useBodyStore((state) => state.selectRegion);

  useCursor(hovered);

  const colored = useMemo(() => {
    const cloned = raw.clone(true);
    const base = new Color(tint);
    cloned.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material = new MeshStandardMaterial({
          color: base,
          metalness: 0.1,
          roughness: 0.85,
          transparent: true,
          opacity: sex === "female" ? 0.85 : 0.92,
        });
      }
    });
    return cloned;
  }, [raw, tint, sex]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.03 * (sex === "female" ? 1 : -1);
  });

  const handleMove = useCallback(
    (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      const region = inferRegionFromPoint(event.point);
      setHoverRegion(region);
      setHovered(true);
    },
    [setHoverRegion],
  );

  const handleLeave = useCallback(() => {
    setHoverRegion(null);
    setHovered(false);
  }, [setHoverRegion]);

  const handleSelect = useCallback(
    (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      const region = inferRegionFromPoint(event.point);
      selectRegion(region, sex);
    },
    [selectRegion, sex],
  );

  return (
    <group
      ref={groupRef}
      position={position}
      scale={MODEL_SCALE * (sex === "male" ? 1.02 : 0.98)}
      rotation={[-Math.PI / 2, 0, 0]}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleSelect}
    >
      <primitive object={colored} />
    </group>
  );
}
