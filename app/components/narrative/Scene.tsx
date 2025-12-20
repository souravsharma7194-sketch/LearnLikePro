"use client";

import Node from "../visual/Node";
import Packet from "../visual/Packet";
import { useApiFlowStore } from "../../state/apiFlowStore";
import { ApiFlowState } from "../../types/apiFlow";

function mapStateToX(state: ApiFlowState) {
  switch (state) {
    case "request_sent":
      return 0;
    case "auth_check":
      return 220;
    case "db_query":
      return 440;
    case "response_success":
    case "response_error":
      return 0;
    default:
      return 0;
  }
}

export default function Scene() {
  const state = useApiFlowStore((s) => s.state);
  const x = mapStateToX(state);

  return (
    <div
      style={{
        position: "relative",
        height: 180,
        marginTop: 40,
      }}
    >
      {/* Nodes */}
      <div style={{ display: "flex", gap: 60 }}>
        <Node label="Client" active={x === 0} />
        <Node label="API Gateway" active={x === 220} />
        <Node label="Database" active={x === 440} />
      </div>

      {/* Packet */}
      <Packet x={x} />
    </div>
  );
}
