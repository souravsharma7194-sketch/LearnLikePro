"use client";

import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import Node3D from "./Node3D";
import Packet3D from "./Packet3D";
import Lights from "./Lights";
import { useApiFlowStore } from "@/app/state/apiFlowStore";

export default function Scene3D() {
  const state = useApiFlowStore((s) => s.state);

  const positionMap: Record<string, [number, number, number]> = {
    idle: [-1.5, 0, 0],
    request_sent: [-1.5, 0, 0],
    auth_check: [0, 0, 0],
    db_query: [1.5, 0, 0],
    response_success: [1.5, 0, 0],
    response_error: [1.5, 0, 0],
  };

  return (
    <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
      <PerspectiveCamera makeDefault position={[0, 2, 6]} />
      <Lights />

      <Node3D label="Client" position={[-1.5, 0, 0]} />
      <Node3D label="API" position={[0, 0, 0]} />
      <Node3D label="DB" position={[1.5, 0, 0]} />

      <Packet3D targetPosition={positionMap[state]} />
    </Canvas>
  );
}
