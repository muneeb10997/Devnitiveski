"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollFilledHeadlineProps {
  text: string;
  className?: string;
}

export function ScrollFilledHeadline({ text, className = '' }: ScrollFilledHeadlineProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
  const fillProgress = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.h2
        style={{ opacity }}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
      >
        {/* Background text (outline) */}
        <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/20" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
          {text}
        </span>
        
        {/* Filled text that reveals on scroll */}
        <motion.span
          className="relative block text-gradient"
          style={{
            clipPath: useTransform(fillProgress, (progress) => `inset(0 ${100 - progress}% 0 0)`)
          }}
        >
          {text}
        </motion.span>
      </motion.h2>
    </div>
  );
}
