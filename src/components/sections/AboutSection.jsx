import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Palette, Users } from 'lucide-react';
import { profileData } from '@/data/profile';
import {
  fadeUpVariant,
  scaleRevealVariant,
  staggerContainer,
  viewportConfig,
} from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';

const statIcons = [Briefcase, Palette, Award, Users];

const accentClasses = {
  electric: {
    border: 'hover:border-electric-400/50',
    glow: 'from-electric-500/20 to-transparent',
    text: 'text-electric-400',
    iconBg: 'bg-electric-500/15 border-electric-400/30 text-electric-400',
  },
  cyan: {
    border: 'hover:border-cyanGlow-400/50',
    glow: 'from-cyanGlow-500/20 to-transparent',
    text: 'text-cyanGlow-400',
    iconBg: 'bg-cyanGlow-500/15 border-cyanGlow-400/30 text-cyanGlow-400',
  },
  violet: {
    border: 'hover:border-violetGlow-400/50',
    glow: 'from-violetGlow-500/20 to-transparent',
    text: 'text-violetGlow-400',
    iconBg: 'bg-violetGlow-500/15 border-violetGlow-400/30 text-violetGlow-400',
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={profileData.about.eyebrow}
          title={profileData.about.heading}
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Bio */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="lg:col-span-6 glass-panel rounded-3xl p-7 sm:p-10 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-electric-500/10 blur-3xl"
            />
            <div className="relative space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
              {profileData.about.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  variants={fadeUpVariant}
                  custom={idx * 0.08}
                  className={idx === 0 ? 'text-slate-100 font-medium text-lg sm:text-xl' : ''}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              variants={fadeUpVariant}
              custom={0.28}
              className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap gap-3"
            >
              {['Clean Code', 'Responsive Interfaces', 'Secure APIs', 'Creative Problem-Solving'].map(
                (pillar) => (
                  <span
                    key={pillar}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono text-cyanGlow-400 bg-navy-950/80 border border-slate-800"
                  >
                    {pillar}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* 4 Statistics Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="lg:col-span-6 grid sm:grid-cols-2 gap-5"
          >
            {profileData.about.stats.map((stat, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              const theme = accentClasses[stat.accent] || accentClasses.electric;
              return (
                <motion.article
                  key={stat.label}
                  variants={scaleRevealVariant}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={`group relative glass-panel rounded-3xl p-7 border border-slate-800/90 ${theme.border} transition-colors duration-300 overflow-hidden`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <div className="relative z-10">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center mb-6 ${theme.iconBg}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p
                      className={`font-display text-4xl sm:text-5xl font-bold tracking-tight ${theme.text}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-300 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
