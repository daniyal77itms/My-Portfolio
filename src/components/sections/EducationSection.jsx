import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { profileData } from '@/data/profile';
import { fadeUpVariant, viewportConfig } from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={profileData.education.eyebrow}
          title={profileData.education.heading}
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {profileData.education.items.map((edu, index) => (
            <motion.article
              key={edu.institution}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeUpVariant}
              custom={index * 0.08}
              className="relative glass-panel rounded-3xl p-7 sm:p-9 border border-slate-800/90 hover:border-electric-400/45 transition-colors duration-300 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-electric-500/10 blur-3xl"
              />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-electric-500/20 to-violetGlow-500/20 border border-electric-400/35 flex items-center justify-center text-cyanGlow-400 shrink-0">
                  <GraduationCap className="w-7 h-7" aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.institution}
                    </h3>
                    {edu.timeline && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/90 border border-slate-700/80 text-cyanGlow-400">
                        {edu.timeline}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-base sm:text-lg font-medium text-electric-400">
                    {edu.degree}
                  </p>

                  <ul className="mt-5 space-y-2 pt-4 border-t border-slate-800/80">
                    {edu.highlights.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-violetGlow-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
