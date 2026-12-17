import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Code2, Cpu, Database, Layers } from 'lucide-react';
import { profileData } from '@/data/profile';
import { EASING } from '@/animations/variants';
import MagneticButton from '@/components/common/MagneticButton';
import { TechIcon } from '@/assets/techIcons';

const coreStackDock = [
  { key: 'react', label: 'React.js' },
  { key: 'nodejs', label: 'Node.js' },
  { key: 'dotnet', label: 'ASP.NET Core' },
  { key: 'sqlserver', label: 'SQL Server' },
  { key: 'docker', label: 'Docker' },
];

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const parallaxVisualY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % profileData.hero.animatedPhrases.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Architectural Grid & Ambient Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 grid-backdrop opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_78%)]" />
        <div className="absolute -top-40 -left-24 w-[34rem] h-[34rem] rounded-full bg-electric-600/20 blur-[140px]" />
        <div className="absolute top-1/4 -right-28 w-[30rem] h-[30rem] rounded-full bg-violetGlow-600/18 blur-[140px]" />
        <div className="absolute -bottom-36 left-1/3 w-[28rem] h-[28rem] rounded-full bg-cyanGlow-500/12 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: parallaxY }}
            className="lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASING }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-cyanGlow-400" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-cyanGlow-400">
                {profileData.hero.role}
              </span>
            </motion.div>

            {/* Main Heading */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: EASING }}
                className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-white"
              >
                Hi, I&apos;m{' '}
                <span className="text-gradient">
                  Daniyal Ahmed
                </span>
              </motion.h1>
            </div>

            {/* Animated Rotating Phrases */}
            <div className="mt-5 min-h-[2.75rem] sm:min-h-[3.25rem] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: EASING }}
                  className="font-display text-xl sm:text-2xl md:text-[1.6rem] font-semibold text-slate-200 tracking-tight"
                >
                  {profileData.hero.animatedPhrases[phraseIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASING }}
              className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl"
            >
              {profileData.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASING }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href={profileData.hero.primaryCta.href}
                onClick={(e) => scrollToSection(e, profileData.hero.primaryCta.href)}
                className="group px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-obsidian bg-white hover:bg-cyanGlow-400 transition-colors duration-200 gap-2"
              >
                <span>{profileData.hero.primaryCta.label}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                href={profileData.hero.secondaryCta.href}
                onClick={(e) => scrollToSection(e, profileData.hero.secondaryCta.href)}
                className="px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-100 bg-navy-900/70 border border-slate-700/80 hover:border-slate-500 hover:bg-navy-800/80 transition-colors duration-200"
              >
                {profileData.hero.secondaryCta.label}
              </MagneticButton>
            </motion.div>

            {/* Capability Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="mt-10 pt-8 border-t border-slate-800/80 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm font-mono text-slate-400"
            >
              <span className="inline-flex items-center gap-2">
                <Code2 className="w-4 h-4 text-electric-400" aria-hidden="true" />
                Frontend Architecture
              </span>
              <span className="inline-flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyanGlow-400" aria-hidden="true" />
                Scalable APIs
              </span>
              <span className="inline-flex items-center gap-2">
                <Database className="w-4 h-4 text-violetGlow-400" aria-hidden="true" />
                SQL &amp; NoSQL Systems
              </span>
            </motion.div>
          </motion.div>

          {/* Right Architectural Full Stack Visual */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: parallaxVisualY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASING }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl glass-panel p-6 sm:p-7 border border-slate-800/90">
              {/* Top Architectural Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
                    System Blueprint
                  </p>
                  <p className="font-display text-base font-semibold text-white mt-0.5">
                    Full Stack Architecture
                  </p>
                </div>
                <span className="text-xs font-mono text-cyanGlow-400 px-2.5 py-1 rounded-md bg-navy-950/90 border border-slate-800">
                  End-to-End
                </span>
              </div>

              {/* Layered System Tiers */}
              <div className="space-y-3">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  className="p-4 rounded-xl bg-navy-950/80 border border-slate-800/90 hover:border-electric-400/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-electric-500/10 border border-electric-400/25 flex items-center justify-center text-electric-400 shrink-0">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Client Interface</p>
                      <p className="text-xs font-mono text-slate-400">React.js · Angular · Tailwind CSS</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">UI</span>
                </motion.div>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  className="p-4 rounded-xl bg-navy-950/80 border border-slate-800/90 hover:border-cyanGlow-400/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-cyanGlow-500/10 border border-cyanGlow-400/25 flex items-center justify-center text-cyanGlow-400 shrink-0">
                      <Cpu className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Application &amp; APIs</p>
                      <p className="text-xs font-mono text-slate-400">Node.js · Express · ASP.NET Core</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">REST</span>
                </motion.div>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  className="p-4 rounded-xl bg-navy-950/80 border border-slate-800/90 hover:border-violetGlow-400/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-violetGlow-500/10 border border-violetGlow-400/25 flex items-center justify-center text-violetGlow-400 shrink-0">
                      <Database className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Data Layer</p>
                      <p className="text-xs font-mono text-slate-400">SQL Server · MySQL · MongoDB</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">DB</span>
                </motion.div>
              </div>

              {/* Integrated Tech Dock */}
              <div className="mt-5 pt-5 border-t border-slate-800/80">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 mb-3">
                  Core Stack
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {coreStackDock.map((tech) => (
                    <div
                      key={tech.key}
                      title={tech.label}
                      className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl bg-navy-950/70 border border-slate-800/80 hover:border-slate-700 transition-colors"
                    >
                      <TechIcon iconKey={tech.key} />
                      <span className="text-[10px] font-mono text-slate-400 truncate max-w-full px-1">
                        {tech.label.split(' ')[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Editorial Scroll Cue */}
      <a
        href="#about"
        onClick={(e) => scrollToSection(e, '#about')}
        aria-label="Scroll to About Me section"
        className="hidden md:flex flex-col items-center gap-2.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] font-mono tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <span className="w-px h-8 bg-slate-700 relative overflow-hidden">
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [-16, 32] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-4 bg-cyanGlow-400"
          />
        </span>
      </a>
    </section>
  );
}
