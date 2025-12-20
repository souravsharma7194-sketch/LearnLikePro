"use client";

import { useApiFlowStore } from "../../state/apiFlowStore";

export default function Controls() {
  const { start, reset } = useApiFlowStore();

  return (
    <div style={{ marginTop: 30, display: "flex", gap: 12 }}>
      <button onClick={start}>Start</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
