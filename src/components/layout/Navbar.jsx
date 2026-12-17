import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '@/data/profile';
import MagneticButton from '@/components/common/MagneticButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileData.navLinks.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        {/* Personal Logo: DA */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Daniyal Ahmed - Home"
        >
          <div className="relative w-10 h-10 rounded-xl bg-navy-900/90 border border-electric-400/35 flex items-center justify-center overflow-hidden shadow-glow transition-transform duration-300 group-hover:scale-105">
            <span className="absolute inset-0 bg-gradient-to-br from-electric-500/20 via-cyanGlow-500/15 to-violetGlow-500/20 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="relative font-display font-bold text-base tracking-wider text-white">
              {profileData.brand.monogram}
            </span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-display font-semibold text-sm text-white leading-tight tracking-tight">
              {profileData.brand.name}
            </span>
            <span className="text-[11px] font-mono text-cyanGlow-400/90 tracking-wide">
              {profileData.brand.title}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links with Animated Underline */}
        <ul
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-navy-900/45 border border-slate-800/70 backdrop-blur-md"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {profileData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            const isHighlighted = hoveredNav ? hoveredNav === link.id : isActive;
            return (
              <li key={link.id} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  onMouseEnter={() => setHoveredNav(link.id)}
                  className={`relative z-10 block px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-electric-400 via-cyanGlow-400 to-violetGlow-400"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact', 'contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-obsidian bg-white hover:bg-cyanGlow-400 transition-colors duration-200"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-navy-900/80 border border-slate-700/70 text-slate-200 hover:text-white hover:border-electric-400/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-4 mt-3 rounded-2xl glass-panel p-5 border border-slate-700/60 shadow-2xl"
          >
            <ul className="flex flex-col gap-1.5">
              {profileData.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-electric-500/15 text-white border border-electric-400/30'
                          : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-cyanGlow-400" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4 border-t border-slate-800/80">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact', 'contact')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-electric-600 to-cyanGlow-500 shadow-glow"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
