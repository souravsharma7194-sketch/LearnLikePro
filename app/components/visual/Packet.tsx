interface PacketProps {
  x: number;
}

export default function Packet({ x }: PacketProps) {
  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: x + 65,
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: "#38bdf8",
        transition: "left 0.6s ease",
      }}
    />
  );
}
