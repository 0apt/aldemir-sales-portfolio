/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import FloatingNavbar from './components/FloatingNavbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import TrajectorySection from './components/TrajectorySection';
import ContactSection from './components/ContactSection';
import ResumindPreviewModal from './components/ResumindPreviewModal';

const GITHUB_AVATAR = '/avatar.png';

export default function App() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<'resumind' | 'agro'>('resumind');
  const [previewTab, setPreviewTab] = useState<'presentation' | 'details'>('presentation');

  const handleOpenProjectModal = (project: 'resumind' | 'agro' = 'resumind', tab: 'presentation' | 'details' = 'presentation') => {
    setSelectedProject(project);
    setPreviewTab(tab);
    setIsPreviewOpen(true);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-white/20 selection:text-white">
      
      {/* Project Showcase Modal with High-Res Production Screens */}
      <ResumindPreviewModal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        initialTab={previewTab}
        projectId={selectedProject}
      />

      {/* Floating Pill Header */}
      <FloatingNavbar avatarUrl={GITHUB_AVATAR} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Section 0: Home / Hero — Single Definitive Identity Spotlight */}
        <HeroSection 
          avatarUrl={GITHUB_AVATAR} 
          onExploreProjects={scrollToProjects} 
        />

        {/* Section 1: Especialidades Técnicas */}
        <AboutSection />

        {/* Section 2: Projetos & Código */}
        <ProjectsSection onOpenProjectModal={handleOpenProjectModal} />

        {/* Section 3: Trajetória, Formação & Qualificações */}
        <TrajectorySection />

        {/* Section 4: Contatos & Conexão */}
        <ContactSection />
      </main>

    </div>
  );
}
