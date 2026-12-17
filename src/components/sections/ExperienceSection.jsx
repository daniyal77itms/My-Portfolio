import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Code2, GraduationCap, Handshake, Palette } from 'lucide-react';
import { experienceData, experienceSectionMeta } from '@/data/experience';
import { fadeUpVariant, viewportConfig } from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';

const iconMap = {
  Code2,
  Palette,
  Handshake,
  GraduationCap,
};

const accentStyles = {
  electric: {
    badge: 'bg-electric-500/15 border-electric-400/35 text-electric-400',
    dot: 'bg-electric-400 shadow-[0_0_16px_rgba(96,165,250,0.9)]',
    borderHover: 'hover:border-electric-400/50',
  },
  cyan: {
    badge: 'bg-cyanGlow-500/15 border-cyanGlow-400/35 text-cyanGlow-400',
    dot: 'bg-cyanGlow-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]',
    borderHover: 'hover:border-cyanGlow-400/50',
  },
  violet: {
    badge: 'bg-violetGlow-500/15 border-violetGlow-400/35 text-violetGlow-400',
    dot: 'bg-violetGlow-400 shadow-[0_0_16px_rgba(167,139,250,0.9)]',
    borderHover: 'hover:border-violetGlow-400/50',
  },
};

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={experienceSectionMeta.eyebrow}
          title={experienceSectionMeta.heading}
          subtitle={experienceSectionMeta.subtitle}
        />

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-[2px] bg-slate-800/90"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute left-5 sm:left-7 top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-electric-400 via-cyanGlow-400 to-violetGlow-400"
            />
          )}

          <div className="space-y-8">
            {experienceData.map((item, idx) => {
              const Icon = iconMap[item.icon] || Code2;
              const style = accentStyles[item.accent] || accentStyles.electric;

              return (
                <motion.article
                  key={item.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  variants={fadeUpVariant}
                  custom={idx * 0.08}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 sm:left-7 top-8 -translate-x-1/2 w-5 h-5 rounded-full bg-obsidian border-2 border-slate-700 flex items-center justify-center"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                  </div>

                  {/* Experience Card */}
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                    transition={{ duration: 0.22 }}
                    className={`glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800/90 ${style.borderHover} transition-colors duration-300`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${style.badge}`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                            {item.category}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                            {item.role}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-semibold border ${style.badge}`}
                      >
                        {item.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-400"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-cyanGlow-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
