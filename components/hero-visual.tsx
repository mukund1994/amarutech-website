"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: "15%", y: "25%", delay: 0 },
  { x: "37%", y: "18%", delay: 0.15 },
  { x: "62%", y: "32%", delay: 0.3 },
  { x: "82%", y: "21%", delay: 0.45 },
  { x: "24%", y: "58%", delay: 0.2 },
  { x: "50%", y: "66%", delay: 0.55 },
  { x: "76%", y: "72%", delay: 0.1 }
];

export function HeroVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="surface-grid absolute inset-0 opacity-35" />
      <motion.div
        className="hero-map absolute left-[58%] top-20 h-[33rem] w-[58rem] -translate-x-1/2 rounded-[2rem] border border-white/10 opacity-75 shadow-2xl shadow-slate-950/20"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 0.75, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 920 540" fill="none">
          <path d="M138 134 C275 60 365 130 470 175 S680 260 762 110" stroke="rgba(125,211,252,.42)" strokeWidth="1.2" />
          <path d="M220 315 C330 255 410 360 520 320 S670 250 780 380" stroke="rgba(226,232,240,.28)" strokeWidth="1.2" />
          <path d="M135 135 L220 315 L462 356 L760 120" stroke="rgba(125,211,252,.24)" strokeWidth="1" />
          <path d="M340 96 L570 178 L700 392" stroke="rgba(255,255,255,.18)" strokeWidth="1" />
        </svg>
        {nodes.map((node) => (
          <motion.span
            key={`${node.x}-${node.y}`}
            className="absolute size-2.5 rounded-full border border-sky-200/80 bg-slate-950 shadow-[0_0_18px_rgba(56,189,248,.32)]"
            style={{ left: node.x, top: node.y }}
            animate={{ scale: [1, 1.22, 1], opacity: [0.62, 0.92, 0.62] }}
            transition={{ duration: 4.8, repeat: Infinity, delay: node.delay, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />
    </div>
  );
}
