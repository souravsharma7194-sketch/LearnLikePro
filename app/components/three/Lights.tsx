"use client";

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.7} castShadow />
      <directionalLight position={[-5, 5, 5]} intensity={0.5} />
    </>
  );
}
