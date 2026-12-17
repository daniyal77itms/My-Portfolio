import React from 'react';
import { ArrowUp, Facebook, Github, Instagram, Linkedin } from 'lucide-react';
import { profileData } from '@/data/profile';

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Facebook: Facebook,
  Instagram: Instagram,
};

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-navy-950/70 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Brand */}
          <div className="md:col-span-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-navy-900 border border-electric-400/35 flex items-center justify-center shadow-glow">
              <span className="font-display font-bold text-base text-gradient">
                {profileData.brand.monogram}
              </span>
            </div>
            <div>
              <p className="font-display font-bold text-lg text-white leading-tight">
                {profileData.brand.name}
              </p>
              <p className="text-xs font-mono text-cyanGlow-400">
                {profileData.brand.title}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {profileData.navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm text-slate-400 hover:text-cyanGlow-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 flex items-center md:justify-end gap-2.5">
            {profileData.socials.map((social) => {
              const Icon = socialIconMap[social.name] || Github;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-xl bg-navy-900/90 border border-slate-800 text-slate-400 hover:text-cyanGlow-400 hover:border-cyanGlow-400/50 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              );
            })}

            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              aria-label="Back to top"
              className="ml-1 w-9 h-9 rounded-xl bg-electric-500/15 border border-electric-400/35 text-electric-400 hover:bg-electric-500/25 flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {profileData.brand.copyrightYear} {profileData.brand.name}. All rights reserved.
          </p>
          <p className="font-mono text-slate-500">
            Full Stack Web Development &amp; Digital Craft
          </p>
        </div>
      </div>
    </footer>
  );
}
