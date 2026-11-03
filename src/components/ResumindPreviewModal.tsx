import React, { useEffect, useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Code2, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  FileCheck, 
  Globe
} from 'lucide-react';
import { TechBadge } from './TechIcon';

export interface ResumindPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'presentation' | 'details';
  projectId?: 'resumind' | 'agro';
}

export default function ResumindPreviewModal({ 
  isOpen, 
  onClose,
  initialTab = 'presentation',
  projectId = 'resumind'
}: ResumindPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<'presentation' | 'details'>(initialTab);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<{ title: string; src: string } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedGalleryImg) {
          setSelectedGalleryImg(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, selectedGalleryImg]);

  if (!isOpen) return null;

  const isAgro = projectId === 'agro';

  // Config for either project
  const projectData = isAgro
    ? {
        name: 'Agro Esporte Clube',
        tagline: 'Plataforma Web Oficial & Hub Institucional',
        url: 'https://agroesporteclube.com.br',
        repo: 'https://github.com/aldemirsalesdev/agro-esporte-clube',
        heroImage: '/assets/aistudio/image_dccefc41.png',
        heroImageAlt: 'Agro Esporte Clube - Hub Oficial',
        description: 'Plataforma web oficial e central de links do Agro Esporte Clube 2026 ("O Brasil que alimenta o mundo agora tem um time"). Desenvolvida com arquitetura moderna, responsividade completa, loja oficial integrada e links para todas as redes sociais.',
        aboutTitle: 'Sobre o Agro Esporte Clube',
        aboutText: 'Desenvolvido por Aldemir Sales para unificar a presença digital do clube, centralizar canais de torcedores, produtos e mídias sociais com carregamento instantâneo e layout 100% responsivo para mobile e desktop.',
        problem: 'Clubes e marcas esportivas necessitam de uma presença digital rápida e confiável para centralizar o tráfego de torcedores, venda de produtos oficiais e comunicação sem perder performance.',
        solution: 'Um hub institucional de alta performance, sem dependências pesadas, com design mobile-first e integração direta com a loja oficial e canais do clube.',
        galleryItems: [
          { title: 'Hub Oficial & Brasão Dourado', filename: 'image_dccefc41.png', fallbackSrc: '/assets/aistudio/image_dccefc41.png' },
          { title: 'Loja Oficial - Compre seu Manto', filename: 'image_dccefc41.png', fallbackSrc: '/assets/aistudio/image_dccefc41.png' },
          { title: 'Central de Canais & Redes Sociais', filename: 'image_dccefc41.png', fallbackSrc: '/assets/aistudio/image_dccefc41.png' },
        ],
        techCategories: [
          { title: 'Front-end Semântico', icon: Code2, skills: ['HTML5', 'CSS3', 'JavaScript'] },
          { title: 'Design & Usabilidade', icon: Layers, skills: ['Design Responsivo', 'Mobile-First'] },
          { title: 'Integrações Externas', icon: Globe, skills: ['Loja Oficial', 'WhatsApp'] },
          { title: 'Qualidade & Performance', icon: ShieldCheck, skills: ['Git', 'SEO Semântico'] },
        ],
        featuresList: [
          'Design Mobile-First',
          'Hub Central de Links',
          'Loja Oficial Integrada',
          'Acesso ao WhatsApp Oficial',
          'Redes Sociais Oficiais',
          'Identidade Visual Premium',
          'Carregamento Ultrarrápido',
          'Layout 100% Responsivo'
        ]
      }
    : {
        name: 'Resumind',
        tagline: 'Otimizador de Currículos ATS com Inteligência Artificial',
        url: 'https://resumind.site',
        repo: 'https://github.com/aldemirsalesdev/resumind',
        heroImage: '/resumind-landing.png',
        heroImageAlt: 'Resumind Landing Page Real Capture',
        description: 'Plataforma Full Stack para análise e otimização de currículos utilizando Inteligência Artificial e critérios inspirados em sistemas ATS.',
        aboutTitle: 'Sobre o Projeto Resumind',
        aboutText: 'O Resumind foi criado e desenvolvido por Aldemir Sales para ajudar candidatos a identificarem problemas que podem impedir seus currículos de passarem pelos filtros automáticos utilizados por sistemas ATS.',
        problem: 'Muitos profissionais qualificados são desqualificados prematuramente por robôs de recrutamento (ATS) devido a falhas na estrutura do arquivo, termos ausentes ou formatação incompatível.',
        solution: 'Uma plataforma desenvolvida para extrair texto de PDF/DOCX, analisar compatibilidades e calcular nota com feedbacks práticos para aprovação na triagem inicial.',
        galleryItems: [
          { title: 'Landing Page Principal', filename: 'resumind-landing.png', fallbackSrc: '/resumind-landing.png' },
          { title: 'Painel & Dashboard', filename: 'resumind-painel.png', fallbackSrc: '/resumind-painel.png' },
          { title: 'Upload de Arquivos PDF/DOCX', filename: 'resumind-upload.png', fallbackSrc: '/resumind-upload.png' },
          { title: 'Análise ATS & Score', filename: 'resumind-nota.png', fallbackSrc: '/resumind-nota.png' },
          { title: 'Editor & Resultado Final', filename: 'resumind-final.png', fallbackSrc: '/resumind-final.png' },
          { title: 'Templates ATS Otimizados', filename: 'resumind-templates.png', fallbackSrc: '/resumind-templates.png' },
          { title: 'Download & Exportação', filename: 'resumind-download.png', fallbackSrc: '/resumind-download.png' },
        ],
        techCategories: [
          { title: 'Backend & Dados', icon: Layers, skills: ['Python', 'Node.js', 'Firebase'] },
          { title: 'Consumo de APIs & IA', icon: Cpu, skills: ['Consumo de APIs', 'Gemini API', 'Groq'] },
          { title: 'Frontend', icon: Code2, skills: ['React', 'TypeScript', 'Tailwind CSS'] },
          { title: 'Processamento', icon: FileCheck, skills: ['pdf-parse', 'Mammoth', 'Multer'] },
          { title: 'Segurança & Validação', icon: ShieldCheck, skills: ['Helmet', 'Rate Limit', 'CORS', 'Zod'] }
        ],
        featuresList: [
          'Upload PDF e DOCX',
          'Parser inteligente',
          'Extração estruturada',
          'Simulador ATS',
          'Score ATS',
          'Feedback inteligente',
          'Editor integrado',
          'Templates ATS',
          'Dashboard'
        ]
      };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      {/* Click backdrop to close */}
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      {/* Modal Window Container */}
      <div className="relative z-10 w-full max-w-4xl my-auto bg-[#0a0a0c] border border-white/15 rounded-xl shadow-2xl overflow-hidden font-sans text-white max-h-[92vh] flex flex-col">
        
        {/* Modal Header Bar with Functional Tabs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-5 py-3 bg-[#121215] border-b border-white/10 shrink-0 gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/80" />
            <span className="text-white font-mono text-xs font-bold tracking-tight">{projectData.name}</span>
            <span className="text-white/30 font-mono text-xs">/</span>
            <span className="text-white/60 font-mono text-xs">Apresentação Oficial</span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* View Switching Buttons */}
            <div className="flex items-center bg-white/5 p-0.5 rounded border border-white/10 font-mono text-xs">
              <button
                onClick={() => setActiveTab('presentation')}
                className={`px-3 py-1 rounded transition-all cursor-pointer ${
                  activeTab === 'presentation'
                    ? 'bg-white text-black font-semibold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Galeria & Visual
              </button>
              <button
                onClick={() => setActiveTab('details')}
                className={`px-3 py-1 rounded transition-all cursor-pointer ${
                  activeTab === 'details'
                    ? 'bg-white text-black font-semibold shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Detalhes do Projeto
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-white/60 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer"
              title="Fechar (Esc)"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-8 text-sm">
          
          {/* ================= HERO SECTION ================= */}
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                  <span>{projectData.name}</span>
                  <span className="text-white/30 font-normal">|</span>
                  <span className="text-white font-medium text-base sm:text-lg">{projectData.tagline}</span>
                </h1>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={projectData.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-8 px-3.5 bg-white text-black hover:bg-zinc-200 font-semibold text-xs rounded-full border border-white transition-all shadow-sm inline-flex items-center justify-center gap-1.5 leading-none shrink-0"
                  >
                    <Globe size={13} className="shrink-0" />
                    <span>Ver Projeto</span>
                  </a>
                  <a
                    href={projectData.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-8 px-3.5 bg-white/5 border border-white/20 hover:border-white/40 text-white font-medium text-xs rounded-full transition-all inline-flex items-center justify-center gap-1.5 leading-none shrink-0"
                  >
                    <Github size={13} className="shrink-0" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-3xl">
                {projectData.description}
              </p>
            </div>

            {/* Featured Main Screenshot (Hero) */}
            <div className="border border-white/15 rounded-lg overflow-hidden bg-[#050507] shadow-xl">
              <div className="px-3.5 py-2 bg-[#121215] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  <span className="text-white/90 font-medium">{projectData.url.replace('https://', '')}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 font-mono">HTTPS</span>
                </div>
                <span className="text-white/40">Captura Real do Projeto</span>
              </div>

              <div className="relative group bg-[#08080a] min-h-[260px] flex items-center justify-center p-2">
                <img
                  src={projectData.heroImage}
                  alt={projectData.heroImageAlt}
                  className="w-full h-auto object-cover rounded max-h-[460px]"
                />
              </div>
            </div>
          </section>

          {activeTab === 'presentation' ? (
            /* ================= GALERIA TAB ================= */
            <section className="space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                    Galeria de Capturas do Projeto
                  </h2>
                  <p className="text-xs text-white/70 mt-0.5">
                    Visualização direta das interfaces originais do {projectData.name}.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-white/40 hidden sm:inline">{projectData.galleryItems.length} Capturas</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {projectData.galleryItems.map((img, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedGalleryImg({ title: img.title, src: img.fallbackSrc })}
                    className="group cursor-pointer bg-[#0e0e11] border border-white/10 hover:border-white/30 rounded-lg overflow-hidden transition-all duration-200"
                  >
                    <div className="relative aspect-video bg-[#050507] flex items-center justify-center overflow-hidden p-1">
                      <img
                        src={img.fallbackSrc}
                        alt={`${projectData.name} - ${img.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-sm"
                      />
                    </div>
                    <div className="p-2.5 bg-[#121215] border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs font-medium text-white/90 truncate">
                        {index + 1}. {img.title}
                      </span>
                      <span className="text-[10px] font-mono text-white/40 group-hover:text-white transition-colors shrink-0 ml-2">
                        Ampliar ↗
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            /* ================= DETALHES DO PROJETO TAB ================= */
            <div className="space-y-8 animate-in fade-in duration-150">
              
              {/* SOBRE O PROJETO */}
              <section className="space-y-3 pt-2">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  {projectData.aboutTitle}
                </h2>
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <p className="text-sm text-white/90 leading-relaxed font-sans">
                    {projectData.aboutText}
                  </p>
                </div>
              </section>

              {/* PROBLEMA & SOLUÇÃO */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <h3 className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                    Problema Real
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {projectData.problem}
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <h3 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    A Solução Desenvolvida
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {projectData.solution}
                  </p>
                </div>
              </section>

              {/* TECNOLOGIAS CATEGORIZADAS */}
              <section className="space-y-4">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  Tecnologias Utilizadas
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {projectData.techCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <div key={cat.title} className="p-3.5 bg-white/5 border border-white/10 rounded-lg space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono text-white/80 font-semibold">
                          <Icon size={14} className="text-white/80 shrink-0" />
                          <span className="truncate">{cat.title}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cat.skills.map((skill) => (
                            <TechBadge key={skill} label={skill} size="sm" />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* RECURSOS ENTREGUES */}
              <section className="space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  Recursos em Operação
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                  {projectData.featuresList.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 rounded bg-white/5 border border-white/10 text-white/90">
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>

            </div>
          )}

        </div>

      </div>

      {/* Expanded Lightbox Modal for Gallery Images */}
      {selectedGalleryImg && (
        <div 
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setSelectedGalleryImg(null)}
              className="absolute -top-10 right-0 text-white/70 hover:text-white flex items-center gap-1.5 text-xs font-mono cursor-pointer"
            >
              <span>Fechar</span>
              <X size={16} />
            </button>
            <img
              src={selectedGalleryImg.src}
              alt={selectedGalleryImg.title}
              className="max-w-full max-h-[82vh] object-contain rounded-lg border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="mt-3 text-white font-mono text-xs text-center font-medium">
              {selectedGalleryImg.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
