import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Code2, Container, GraduationCap, Palette } from 'lucide-react';
import { profileData } from '@/data/profile';
import { fadeUpVariant, viewportConfig } from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';

const achievementIconMap = {
  Code2,
  Container,
  GraduationCap,
  Palette,
  Award,
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 w-[28rem] h-[28rem] rounded-full bg-cyanGlow-500/8 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={profileData.achievements.eyebrow}
          title={profileData.achievements.heading}
          subtitle={profileData.achievements.subtitle}
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {profileData.achievements.items.map((item, index) => {
            const Icon = achievementIconMap[item.icon] || Award;
            return (
              <motion.article
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                variants={fadeUpVariant}
                custom={index * 0.08}
                className="glass-panel rounded-3xl p-7 sm:p-8 border border-slate-800/90 hover:border-cyanGlow-400/45 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric-500/20 to-cyanGlow-500/20 border border-electric-400/35 flex items-center justify-center text-cyanGlow-400 shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/90 border border-slate-700/80 text-cyanGlow-400">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-electric-400">
                    {item.issuer}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-slate-300">
                  <BadgeCheck className="w-4 h-4 text-cyanGlow-400 shrink-0" aria-hidden="true" />
                  <span>{item.credentialNote}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
