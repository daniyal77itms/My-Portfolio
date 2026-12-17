import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { profileData } from '@/data/profile';
import { withBasePath } from '@/utils/basePath';
import ScrollProgress from '@/components/common/ScrollProgress';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import EducationSection from '@/components/sections/EducationSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePage() {
  const ogImageUrl = withBasePath(profileData.seo.ogImage);

  return (
    <>
      <Head>
        <title>{profileData.seo.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={profileData.seo.description} />
        <meta
          name="keywords"
          content="Daniyal Ahmed, Full Stack Developer, Web Developer, React, Next.js, Node.js, ASP.NET Core, Portfolio"
        />
        <meta name="author" content={profileData.brand.name} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={profileData.seo.title} />
        <meta property="og:description" content={profileData.seo.description} />
        <meta property="og:image" content={ogImageUrl} />

        {/* Twitter Card Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={profileData.seo.title} />
        <meta name="twitter:description" content={profileData.seo.description} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Head>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-electric-600 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <motion.main
        id="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <AchievementsSection />
        <ContactSection />
      </motion.main>

      <Footer />
    </>
  );
}
