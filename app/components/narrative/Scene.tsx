"use client";

import Node from "../visual/Node";
import Packet from "../visual/Packet";
import { useApiFlowStore } from "../../state/apiFlowStore";

export default function Scene() {
  const state = useApiFlowStore((s) => s.state);

  // Map current API flow state to the active node
  let activeNode: "client" | "api" | "db" | null = null;

  switch (state) {
    case "request_sent":
      activeNode = "client";
      break;
    case "auth_check":
      activeNode = "api";
      break;
    case "db_query":
      activeNode = "db";
      break;
    default:
      activeNode = null;
  }

  return (
    <div>
      {/* Nodes */}
      <div style={{ display: "flex", gap: 60, marginTop: 40 }}>
        <Node label="Client" active={activeNode === "client"} />
        <Node label="API Gateway" active={activeNode === "api"} />
        <Node label="Database" active={activeNode === "db"} />
      </div>

      {/* Packet */}
      <Packet activeNode={activeNode} />
    </div>
  );
}
