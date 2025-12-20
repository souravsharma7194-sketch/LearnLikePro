"use client";

import { motion } from "framer-motion";

export default function Packet({ x }: { x: number }) {
  return (
    <motion.div
      animate={{ x }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
      }}
      style={{
        position: "absolute",
        top: 120,
        left: 65,
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: "#38bdf8",
      }}
    />
  );
}
