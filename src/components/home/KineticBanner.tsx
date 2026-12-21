"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

export default function KineticBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xTransform = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  if (shouldReduceMotion) {
    return (
      <div className="w-full py-8 text-center text-[#e8e3de] bg-[#b86346] font-serif font-medium text-xl tracking-widest uppercase border-y border-[#2d2522]/20">
        Investing in Tomorrow
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full py-8 bg-[#b86346] overflow-hidden border-y border-[#2d2522]/20 shadow-inner">
      <motion.div
        style={{ x: xTransform, opacity: opacityTransform, willChange: "transform, opacity" }}
        className="whitespace-nowrap flex items-center justify-around min-w-[150%] gap-12 text-[#e8e3de] font-serif font-medium text-xl md:text-2xl tracking-[0.25em] uppercase select-none"
      >
        <span>Investing in Tomorrow</span>
        <span className="text-[#e8e3de]/40">•</span>
        <span>Revive • Restore • Renew</span>
        <span className="text-[#e8e3de]/40">•</span>
        <span>Investing in Tomorrow</span>
        <span className="text-[#e8e3de]/40">•</span>
        <span>Architectural Vision</span>
      </motion.div>
    </div>
  );
}
