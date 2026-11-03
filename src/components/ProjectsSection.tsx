import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  Github, 
  Eye, 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import { TechBadge } from './TechIcon';
import FadeInUp from './FadeInUp';

interface ProjectsSectionProps {
  onOpenProjectModal: (project: 'resumind' | 'agro', tab?: 'presentation' | 'details') => void;
}

export default function ProjectsSection({ onOpenProjectModal }: ProjectsSectionProps) {
  // Slideshow State for Resumind
  const [resumindSlideIndex, setResumindSlideIndex] = useState(0);
  const [isResumindHovered, setIsResumindHovered] = useState(false);

  const resumindSlides = [
    { src: '/resumind-landing.png', label: '01. Landing Page', desc: 'Hero & Proposta de Valor' },
    { src: '/resumind-painel.png', label: '02. Dashboard', desc: 'Gestão de Currículos' },
    { src: '/resumind-upload.png', label: '03. Upload & OCR', desc: 'Extração Automática de PDF' },
    { src: '/resumind-nota.png', label: '04. Diagnóstico ATS', desc: 'Score & Análise de Requisitos' },
    { src: '/resumind-templates.png', label: '05. Templates ATS', desc: 'Modelos Profissionais' },
    { src: '/resumind-final.png', label: '06. Otimizador IA', desc: 'Reformulação com IA' },
    { src: '/resumind-download.png', label: '07. Exportação', desc: 'Download em Alta Resolução' },
  ];

  // Slideshow State for Agro Esporte Clube
  const [agroSlideIndex, setAgroSlideIndex] = useState(0);
  const [isAgroHovered, setIsAgroHovered] = useState(false);

  const agroSlides = [
    { src: '/assets/aistudio/image_dccefc41.png', label: '01. Hub Institucional', desc: 'Central Oficial & Brasão Dourado' },
    { src: '/assets/aistudio/image_dccefc41.png', label: '02. Loja Oficial', desc: 'Manto Oficial e Produtos do Clube' },
    { src: '/assets/aistudio/image_dccefc41.png', label: '03. Redes & Canais', desc: 'WhatsApp, Instagram, TikTok e YouTube' },
  ];

  // Auto-play slideshows on hover
  useEffect(() => {
    if (!isResumindHovered) return;
    const timer = setInterval(() => {
      setResumindSlideIndex((prev) => (prev + 1) % resumindSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isResumindHovered, resumindSlides.length]);

  useEffect(() => {
    if (!isAgroHovered) return;
    const timer = setInterval(() => {
      setAgroSlideIndex((prev) => (prev + 1) % agroSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isAgroHovered, agroSlides.length]);

  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 scroll-mt-20 overflow-hidden">
      
      {/* Dev Header Pill Badge */}
      <FadeInUp delay={0.05} yOffset={16}>
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-200 bg-zinc-900 py-1.5 px-4 rounded-full border border-zinc-700 shadow-md">
            <span className="font-consolas text-emerald-400 font-bold">// 02</span>
            <span className="text-zinc-500 select-none">|</span>
            <span className="font-semibold text-white">Projetos em Produção</span>
          </div>
        </div>

        {/* High-Contrast Section Title */}
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Aplicações em Operação
          </h2>
          <p className="font-consolas text-xs sm:text-sm text-zinc-400">
            Aplicações web completas desenvolvidas para resolver problemas reais e atender demandas de mercado
          </p>
        </div>
      </FadeInUp>

      {/* Projects Grid — Symmetrical Side-by-Side Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        
        {/* ================= PROJECT 1: RESUMIND ================= */}
        <FadeInUp delay={0.1} yOffset={28} className="h-full flex flex-col">
          <div 
            onMouseEnter={() => setIsResumindHovered(true)}
            onMouseLeave={() => setIsResumindHovered(false)}
            className="h-full flex flex-col justify-between rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            {/* Top Bar with Badge & Role */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 sm:gap-3 shrink-0">
              <span className="text-[10px] font-consolas font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-wider whitespace-nowrap shrink-0">
                Produção • Em Operação
              </span>
              <span className="font-consolas text-[10px] sm:text-xs text-zinc-400 font-semibold truncate sm:whitespace-nowrap">
                TypeScript, React & Node.js
              </span>
            </div>

            {/* Media Area: Browser Mockup + Slideshow */}
            <div className="relative bg-black border-b border-zinc-800 shrink-0">
              
              {/* Browser chrome header */}
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-zinc-950 border-b border-zinc-900 text-xs font-consolas text-zinc-400 gap-2 min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="ml-1 sm:ml-2 text-zinc-200 font-semibold truncate text-[11px] sm:text-xs min-w-0">
                    https://resumind.site
                  </span>
                </div>
                <a
                  href="https://resumind.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold shrink-0 ml-1.5"
                >
                  <span>Abrir</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              {/* Image Frame with Interactive Slideshow */}
              <div 
                onClick={() => onOpenProjectModal('resumind', 'presentation')}
                className="relative h-56 sm:h-64 overflow-hidden bg-black cursor-pointer select-none group/img"
              >
                {resumindSlides.map((slide, idx) => (
                  <img
                    key={slide.label}
                    src={slide.src}
                    alt={`Resumind ${slide.label}`}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                      idx === resumindSlideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                ))}

                {/* Left/Right Chevrons */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setResumindSlideIndex((prev) => (prev === 0 ? resumindSlides.length - 1 : prev - 1));
                  }}
                  aria-label="Slide anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 hover:bg-black border border-zinc-700 hover:border-white text-white flex items-center justify-center transition-all shadow-lg z-20 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setResumindSlideIndex((prev) => (prev + 1) % resumindSlides.length);
                  }}
                  aria-label="Próximo slide"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 hover:bg-black border border-zinc-700 hover:border-white text-white flex items-center justify-center transition-all shadow-lg z-20 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Slide Sub-bar */}
              <div className="px-4 py-2.5 bg-zinc-900 border-t border-zinc-800/80 flex items-center justify-between text-xs font-consolas">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-emerald-400 font-bold">
                    [{resumindSlideIndex + 1}/{resumindSlides.length}]
                  </span>
                  <span className="text-white font-medium truncate">
                    {resumindSlides[resumindSlideIndex].label}
                  </span>
                </div>

                {/* Slide Dots */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {resumindSlides.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setResumindSlideIndex(dotIdx)}
                      aria-label={`Slide ${dotIdx + 1}`}
                      className={`transition-all rounded-full cursor-pointer ${
                        dotIdx === resumindSlideIndex
                          ? 'w-4 h-1.5 bg-emerald-400'
                          : 'w-1.5 h-1.5 bg-zinc-600 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                  Resumind - Otimizador de Currículos ATS
                </h3>
                <p className="text-xs font-consolas text-emerald-400 font-semibold">
                  // Aplicação Full Stack em Produção
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  Plataforma completa para diagnóstico, análise estrutural e reformulação de currículos com inteligência artificial, focando em aprovação na triagem automatizada (ATS) de empresas de tecnologia.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-zinc-800">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  <TechBadge label="TypeScript" size="sm" />
                  <TechBadge label="React" size="sm" />
                  <TechBadge label="Tailwind CSS" size="sm" />
                  <TechBadge label="Node.js" size="sm" />
                </div>

                {/* Laser-Aligned Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://resumind.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 rounded-full bg-white text-black font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-white hover:bg-zinc-200 transition-all shadow-md cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <span>Acessar Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenProjectModal('resumind', 'presentation')}
                    className="h-10 px-4 rounded-full bg-zinc-900 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800 transition-all cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <Eye className="w-4 h-4 shrink-0 text-zinc-400" />
                    <span>Ver Telas</span>
                  </button>

                  <a
                    href="https://github.com/aldemirsalesdev/resumind"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 rounded-full bg-zinc-900 text-zinc-200 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 hover:text-white transition-all cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <Github className="w-4 h-4 shrink-0" />
                    <span>Repositório</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* ================= PROJECT 2: AGRO ESPORTE CLUBE ================= */}
        <FadeInUp delay={0.2} yOffset={28} className="h-full flex flex-col">
          <div 
            onMouseEnter={() => setIsAgroHovered(true)}
            onMouseLeave={() => setIsAgroHovered(false)}
            className="h-full flex flex-col justify-between rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            {/* Top Bar with Badge & Role */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 sm:gap-3 shrink-0">
              <span className="text-[10px] font-consolas font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-wider whitespace-nowrap shrink-0">
                Produção • Em Operação
              </span>
              <span className="font-consolas text-[10px] sm:text-xs text-zinc-400 font-semibold truncate sm:whitespace-nowrap">
                HTML5, CSS3 & JavaScript
              </span>
            </div>

            {/* Media Area: Browser Mockup + Slideshow */}
            <div className="relative bg-black border-b border-zinc-800 shrink-0">
              
              {/* Browser chrome header */}
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-zinc-950 border-b border-zinc-900 text-xs font-consolas text-zinc-400 gap-2 min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="ml-1 sm:ml-2 text-zinc-200 font-semibold truncate text-[11px] sm:text-xs min-w-0">
                    https://agroesporteclube.com.br
                  </span>
                </div>
                <a
                  href="https://agroesporteclube.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold shrink-0 ml-1.5"
                >
                  <span>Abrir</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              {/* Image Frame with Interactive Slideshow */}
              <div 
                onClick={() => onOpenProjectModal('agro', 'presentation')}
                className="relative h-56 sm:h-64 overflow-hidden bg-black cursor-pointer select-none group/img"
              >
                {agroSlides.map((slide, idx) => (
                  <img
                    key={slide.label}
                    src={slide.src}
                    alt={`Agro Esporte Clube ${slide.label}`}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                      idx === agroSlideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                ))}

                {/* Left/Right Chevrons */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAgroSlideIndex((prev) => (prev === 0 ? agroSlides.length - 1 : prev - 1));
                  }}
                  aria-label="Slide anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 hover:bg-black border border-zinc-700 hover:border-white text-white flex items-center justify-center transition-all shadow-lg z-20 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAgroSlideIndex((prev) => (prev + 1) % agroSlides.length);
                  }}
                  aria-label="Próximo slide"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 hover:bg-black border border-zinc-700 hover:border-white text-white flex items-center justify-center transition-all shadow-lg z-20 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Slide Sub-bar */}
              <div className="px-4 py-2.5 bg-zinc-900 border-t border-zinc-800/80 flex items-center justify-between text-xs font-consolas">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-emerald-400 font-bold">
                    [{agroSlideIndex + 1}/{agroSlides.length}]
                  </span>
                  <span className="text-white font-medium truncate">
                    {agroSlides[agroSlideIndex].label}
                  </span>
                </div>

                {/* Slide Dots */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {agroSlides.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setAgroSlideIndex(dotIdx)}
                      aria-label={`Slide ${dotIdx + 1}`}
                      className={`transition-all rounded-full cursor-pointer ${
                        dotIdx === agroSlideIndex
                          ? 'w-4 h-1.5 bg-emerald-400'
                          : 'w-1.5 h-1.5 bg-zinc-600 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                  Agro Esporte Clube - Plataforma Web Oficial
                </h3>
                <p className="text-xs font-consolas text-emerald-400 font-semibold">
                  // Plataforma Web & Hub Institucional
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  Plataforma web oficial e central de links do Agro Esporte Clube 2026. Desenvolvida com arquitetura moderna, layout 100% responsivo para mobile e desktop, loja oficial integrada e links institucionais.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-zinc-800">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  <TechBadge label="HTML5" size="sm" />
                  <TechBadge label="JavaScript" size="sm" />
                  <TechBadge label="CSS3" size="sm" />
                  <TechBadge label="Design Responsivo" size="sm" />
                </div>

                {/* Laser-Aligned Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://agroesporteclube.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 rounded-full bg-white text-black font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-white hover:bg-zinc-200 transition-all shadow-md cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <span>Acessar Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenProjectModal('agro', 'presentation')}
                    className="h-10 px-4 rounded-full bg-zinc-900 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800 transition-all cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <Eye className="w-4 h-4 shrink-0 text-zinc-400" />
                    <span>Ver Telas</span>
                  </button>

                  <a
                    href="https://github.com/aldemirsalesdev/agro-esporte-clube"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 rounded-full bg-zinc-900 text-zinc-200 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 hover:text-white transition-all cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <Github className="w-4 h-4 shrink-0" />
                    <span>Repositório</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>

      </div>

    </section>
  );
}
