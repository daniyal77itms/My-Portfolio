import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { skillCategories, skillsSectionMeta } from '@/data/skills';
import {
  EASING,
  fadeUpVariant,
  staggerContainer,
  viewportConfig,
} from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';
import { TechIcon } from '@/assets/techIcons';

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[24rem] rounded-full bg-electric-600/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={skillsSectionMeta.eyebrow}
          title={skillsSectionMeta.heading}
          subtitle={skillsSectionMeta.subtitle}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap items-center gap-2.5 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'text-white'
                : 'text-slate-400 hover:text-slate-200 bg-navy-900/50 border border-slate-800'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skills-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-600 to-cyanGlow-500 shadow-glow"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 bg-navy-900/50 border border-slate-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-600 to-cyanGlow-500 shadow-glow"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Skill Category Cards */}
        <motion.div
          layout
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <motion.article
                key={category.id}
                layout
                variants={fadeUpVariant}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASING }}
                className={`group relative glass-panel rounded-3xl p-7 border border-slate-800/90 ${category.borderAccent} transition-all duration-300 overflow-hidden ${
                  category.id === 'frontend' && selectedCategory === 'all'
                    ? 'md:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${category.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.description}
                      </p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full text-xs font-mono text-cyanGlow-400 bg-navy-950/80 border border-slate-800">
                      {category.items.length} tech
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {category.items.map((skill) => (
                      <motion.div
                        key={`${category.id}-${skill.name}`}
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { y: -4, scale: 1.03 }
                        }
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-navy-950/80 border border-slate-800/90 hover:border-cyanGlow-400/50 hover:bg-navy-900/90 hover:shadow-[0_0_20px_rgba(34,211,238,0.16)] transition-colors duration-200"
                      >
                        <TechIcon iconKey={skill.iconKey} />
                        <span className="text-sm font-medium text-slate-200">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
