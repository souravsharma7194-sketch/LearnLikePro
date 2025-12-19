interface PacketProps {
  activeNode: "client" | "api" | "db" | null;
}

export default function Packet({ activeNode }: PacketProps) {
  const colors = {
    client: "#0ea5e9",
    api: "#fbbf24",
    db: "#22c55e",
  };

  const positions = {
    client: "0px",
    api: "180px",
    db: "360px",
  };

  const left = activeNode ? positions[activeNode] : "0px";

  return (
    <div
      style={{
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: activeNode ? colors[activeNode] : "#64748b",
        position: "relative",
        left,
        transition: "all 0.5s ease",
        marginTop: 20,
      }}
    ></div>
  );
}
