"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

interface Packet3DProps {
  targetPosition: [number, number, number];
  speed?: number;
}

export default function Packet3D({ targetPosition, speed = 2 }: Packet3DProps) {
  const ref = useRef<any>(null);

  useFrame(({ clock }, delta) => {
    if (ref.current) {
      // simple linear interpolation towards target
      ref.current.position.x += (targetPosition[0] - ref.current.position.x) * delta * speed;
      ref.current.position.y += (targetPosition[1] - ref.current.position.y) * delta * speed;
      ref.current.position.z += (targetPosition[2] - ref.current.position.z) * delta * speed;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.15, 32, 32]} />
      <meshStandardMaterial color="#38bdf8" />
    </mesh>
  );
}
