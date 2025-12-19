"use client";

import { useApiFlowStore } from "../../state/apiFlowStore";

export default function Controls() {
  const dispatch = useApiFlowStore((s) => s.dispatch);

  return (
    <div style={{ marginTop: 30, display: "flex", gap: 12 }}>
      <button onClick={() => dispatch("SEND_REQUEST")}>Send Request</button>
      <button onClick={() => dispatch("AUTH_FAILURE")}>Fail Auth</button>
      <button onClick={() => dispatch("DB_FAILURE")}>DB Error</button>
      <button onClick={() => dispatch("RESET")}>Reset</button>
    </div>
  );
}
