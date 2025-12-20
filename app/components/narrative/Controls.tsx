"use client";

import { useApiFlowStore } from "../../state/apiFlowStore";

export default function Controls() {
  const { dispatch, setAutoRun } = useApiFlowStore();

  return (
    <div style={{ marginTop: 30, display: "flex", gap: 12 }}>
      <button onClick={() => setAutoRun(true)}>Start</button>

      <button
        onClick={() => {
          setAutoRun(false);
          dispatch("RESET");
        }}
      >
        Reset
      </button>
    </div>
  );
}
