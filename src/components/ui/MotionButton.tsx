"use client";

import { motion, useMotionValue, useTransform, HTMLMotionProps } from "framer-motion";
import React, { useRef } from "react";
import { themeConfig } from "@/theme.config";

interface MotionButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glass";
}

export function MotionButton({ children, variant = "primary", className = "", ...props }: MotionButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const textX = useTransform(x, [-50, 50], [-5, 5]);
  const textY = useTransform(y, [-50, 50], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Magnetic pull distance
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    x.set(distanceX * 0.3);
    y.set(distanceY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getVariantClasses = () => {
    switch(variant) {
      case "primary": return "bg-champagne text-midnight";
      case "secondary": return "bg-transparent border border-cream/20 text-cream hover:bg-cream/5";
      case "glass": return "liquid-glass text-cream hover:bg-white/10";
      default: return "bg-champagne text-midnight";
    }
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98, y: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 } as any}
      style={{ x, y }}
      className={`relative px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase overflow-hidden transition-colors ${getVariantClasses()} ${className}`}
      {...props}
    >
      <motion.span style={{ x: textX, y: textY, display: "inline-block" }}>
        {children}
      </motion.span>
    </motion.button>
  );
}
