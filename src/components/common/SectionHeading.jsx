import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant, viewportConfig } from '@/animations/variants';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeUpVariant}
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} mb-14 md:mb-16 ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-cyanGlow-400 mb-4 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="w-6 h-px bg-cyanGlow-400/75" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
