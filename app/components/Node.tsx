interface NodeProps {
  label: string;
}

export default function Node({ label }: NodeProps) {
  return (
    <div
      style={{
        width: 140,
        height: 80,
        borderRadius: 12,
        background: "#0f172a",
        color: "white",
        display: "grid",
        placeItems: "center",
        fontWeight: 600,
      }}
    >
      {label}
    </div>
  );
}
