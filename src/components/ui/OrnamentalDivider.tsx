"use client";

import { motion } from "framer-motion";

interface OrnamentalDividerProps {
  light?: boolean;
  className?: string;
}

export function OrnamentalDivider({
  light = false,
  className = "",
}: OrnamentalDividerProps) {
  const lineColor = light ? "bg-gold/45" : "bg-gold/40";
  const strokeColor = light ? "#D4A94E" : "#B8862D";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-14 origin-right ${lineColor}`}
      />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="12" cy="12" r="2.2" fill={strokeColor} />
      </svg>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-14 origin-left ${lineColor}`}
      />
    </div>
  );
}
