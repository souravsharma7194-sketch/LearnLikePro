"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";

interface Node3DProps {
  position: [number, number, number];
  label: string;
  active?: boolean;
}

export default function Node3D({ position, label, active }: Node3DProps) {
  const ref = useRef<any>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      // floating animation
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 2) * 0.2;
      // optional rotation
      ref.current.rotation.y = Math.sin(clock.getElapsedTime()) * 0.2;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[1.6, 0.8, 0.4]} />
        <meshStandardMaterial
          color={active ? "#38bdf8" : "#0f172a"}
          emissive={active ? "#0ea5e9" : "#000000"}
          emissiveIntensity={active ? 0.6 : 0}
        />
      </mesh>
      <Text
        position={[0, 0, 0.3]}
        fontSize={0.18}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}
