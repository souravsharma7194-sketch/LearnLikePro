"use client";

import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("@/app/components/three/Scene3D"), {
  ssr: false,
  loading: () => (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      Loading 3D Scene...
    </div>
  )
});

export default function Page() {
  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'fixed',
      top: 0,
      left: 0,
      margin: 0,
      padding: 0
    }}>
      <Scene3D />
    </div>
  );
}