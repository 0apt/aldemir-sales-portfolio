import React from 'react';
import { motion } from 'framer-motion';

interface FadeInUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  viewportMargin?: string;
  amount?: number | 'some' | 'all';
  key?: React.Key;
}

export default function FadeInUp({
  children,
  delay = 0,
  duration = 0.65,
  yOffset = 20,
  className = '',
  viewportMargin = '0px 0px -60px 0px',
  amount = 0.12
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: viewportMargin, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1] // Fluid, high-end deceleration curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
