"use client";

import { useApiFlowStore } from "../../state/apiFlowStore";
import { narrativeMap } from "../../engine/narrativeMap";

export default function Narration() {
  const state = useApiFlowStore((s) => s.state);

  return (
    <p style={{ marginTop: 30, fontSize: 18 }}>
      {narrativeMap[state]}
    </p>
  );
}
