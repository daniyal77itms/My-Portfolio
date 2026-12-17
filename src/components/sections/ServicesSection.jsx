import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Layers, LayoutTemplate, PenTool, ServerCog } from 'lucide-react';
import { servicesData, servicesSectionMeta } from '@/data/services';
import {
  scaleRevealVariant,
  staggerContainer,
  viewportConfig,
} from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';

const iconRegistry = {
  Layers,
  LayoutTemplate,
  ServerCog,
  PenTool,
};

function ServiceCard({ service }) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const Icon = iconRegistry[service.icon] || Layers;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <motion.article
      variants={scaleRevealVariant}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="group relative glass-panel rounded-3xl p-7 sm:p-8 border border-slate-800/90 hover:border-electric-400/50 transition-colors duration-300 overflow-hidden flex flex-col justify-between"
    >
      {/* Dynamic Mouse Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.16), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="w-13 h-13 p-3.5 rounded-2xl bg-gradient-to-br from-electric-500/20 via-cyanGlow-500/15 to-violetGlow-500/20 border border-electric-400/30 text-cyanGlow-400 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="font-mono text-sm font-semibold text-slate-500 group-hover:text-cyanGlow-400 transition-colors">
            {service.number}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
          {service.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
          {service.description}
        </p>

        <ul className="mt-6 space-y-2.5 pt-5 border-t border-slate-800/80">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-slate-300"
            >
              <span className="mt-0.5 w-5 h-5 rounded-full bg-cyanGlow-500/15 border border-cyanGlow-400/30 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-cyanGlow-400" aria-hidden="true" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={servicesSectionMeta.eyebrow}
          title={servicesSectionMeta.heading}
          subtitle={servicesSectionMeta.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6 lg:gap-7"
        >
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
