import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import {
  projectCategories,
  projectsData,
  projectsSectionMeta,
} from '@/data/projects';
import { EASING, fadeUpVariant, viewportConfig } from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';
import { withBasePath } from '@/utils/basePath';

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalMode, setModalMode] = useState('demo');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAction = (project, mode) => {
    const targetUrl = mode === 'demo' ? project.liveUrl : project.githubUrl;
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalMode(mode);
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[34rem] h-[34rem] rounded-full bg-violetGlow-600/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={projectsSectionMeta.eyebrow}
          title={projectsSectionMeta.heading}
          subtitle={projectsSectionMeta.subtitle}
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2.5 mb-12"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white bg-navy-900/50 border border-slate-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-600 via-electric-500 to-cyanGlow-500 shadow-glow"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Large Project Showcase Grid */}
        <motion.div
          layout
          className="grid lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                variants={fadeUpVariant}
                custom={index * 0.06}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className={`group glass-panel rounded-3xl overflow-hidden border border-slate-800/90 hover:border-cyanGlow-400/45 transition-all duration-300 flex flex-col ${
                  index === 0 && activeCategory === 'All' ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Project Thumbnail */}
                <div
                  className={`relative overflow-hidden bg-navy-950 ${
                    index === 0 && activeCategory === 'All'
                      ? 'lg:col-span-7 min-h-[260px] sm:min-h-[340px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={withBasePath(project.thumbnail)}
                    alt={`${project.title} preview illustration`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
                  />

                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-md text-xs font-mono bg-navy-950/90 border border-slate-700/80 text-cyanGlow-400 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Body */}
                <div
                  className={`p-7 sm:p-8 flex flex-col justify-between ${
                    index === 0 && activeCategory === 'All' ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white group-hover:text-cyanGlow-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technology Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-mono text-slate-200 bg-navy-950/80 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleAction(project, 'demo')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-obsidian bg-white hover:bg-cyanGlow-400 transition-colors duration-200"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(project, 'github')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-navy-950/80 border border-slate-700/80 hover:border-slate-500 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Details / Placeholder Configuration Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: EASING }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-8 border border-electric-400/35 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-electric-500/15 border border-electric-400/30 flex items-center justify-center text-cyanGlow-400">
                    {modalMode === 'demo' ? (
                      <Layers className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-cyanGlow-400">
                      {modalMode === 'demo'
                        ? 'Project Architecture Preview'
                        : 'Technical Stack & Details'}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="font-display text-xl font-bold text-white"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="w-9 h-9 rounded-xl bg-navy-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 rounded-2xl overflow-hidden border border-slate-800 bg-navy-950">
                <img
                  src={withBasePath(selectedProject.thumbnail)}
                  alt={`${selectedProject.title} showcase graphic`}
                  className="w-full h-48 object-cover"
                />
              </div>

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Architecture Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-cyanGlow-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-electric-500/10 border border-electric-400/25 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                <Info className="w-4 h-4 text-electric-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  {modalMode === 'demo'
                    ? 'Interactive architecture summary for this project. Reach out via the contact section for a walkthrough or live demonstration.'
                    : 'Source code walkthrough and repository access are available upon request via the contact section.'}
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-navy-900 border border-slate-700 hover:border-cyanGlow-400/60 transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
