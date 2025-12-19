interface NodeProps {
  label: string;
  active?: boolean;
}

export default function Node({ label, active = false }: NodeProps) {
  return (
    <div
      style={{
        width: 150,
        height: 90,
        borderRadius: 12,
        background: active ? "#0369a1" : "#0f172a",
        color: "white",
        display: "grid",
        placeItems: "center",
        fontWeight: 600,
        outline: active ? "3px solid cyan" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {label}
    </div>
  );
}

