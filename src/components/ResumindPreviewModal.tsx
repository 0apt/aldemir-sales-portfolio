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
  Image as ImageIcon,
  Sparkles,
  Globe
} from 'lucide-react';

interface ResumindPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'presentation' | 'details';
}

export default function ResumindPreviewModal({ 
  isOpen, 
  onClose,
  initialTab = 'presentation' 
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

  // Real gallery images list from /public/
  const galleryItems = [
    { title: 'Landing Page Principal', filename: 'resumind-landing.png', fallbackSrc: '/resumind-landing.png' },
    { title: 'Painel & Dashboard', filename: 'resumind-painel.png', fallbackSrc: '/resumind-painel.png' },
    { title: 'Upload de Arquivos PDF/DOCX', filename: 'resumind-upload.png', fallbackSrc: '/resumind-upload.png' },
    { title: 'Análise ATS & Score', filename: 'resumind-nota.png', fallbackSrc: '/resumind-nota.png' },
    { title: 'Editor & Resultado Final', filename: 'resumind-final.png', fallbackSrc: '/resumind-final.png' },
    { title: 'Templates ATS Otimizados', filename: 'resumind-templates.png', fallbackSrc: '/resumind-templates.png' },
    { title: 'Download & Exportação', filename: 'resumind-download.png', fallbackSrc: '/resumind-download.png' },
  ];

  const techCategories = [
    {
      title: 'Frontend',
      icon: Code2,
      skills: ['React', 'TypeScript', 'Tailwind CSS']
    },
    {
      title: 'Backend',
      icon: Layers,
      skills: ['Node.js', 'Express', 'Python']
    },
    {
      title: 'Inteligência Artificial',
      icon: Cpu,
      skills: ['Gemini API', 'Groq']
    },
    {
      title: 'Banco de Dados',
      icon: Database,
      skills: ['Firebase']
    },
    {
      title: 'Processamento',
      icon: FileCheck,
      skills: ['pdf-parse', 'Mammoth', 'Multer']
    },
    {
      title: 'Segurança & Validação',
      icon: ShieldCheck,
      skills: ['Helmet', 'Rate Limit', 'CORS', 'Zod']
    }
  ];

  const featuresList = [
    'Upload PDF e DOCX',
    'Parser inteligente',
    'Extração estruturada',
    'Simulador ATS',
    'Score ATS',
    'Feedback inteligente',
    'Editor integrado',
    'Templates ATS',
    'Dashboard'
  ];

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
            <span className="text-white font-mono text-xs font-bold tracking-tight">Resumind</span>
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
                  <span>Resumind</span>
                  <span className="text-white/30 font-normal">|</span>
                  <span className="text-white">Análise ATS</span>
                </h1>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://resumind.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-black hover:bg-white/90 font-semibold text-xs rounded transition-all shadow-sm"
                  >
                    <Globe size={13} />
                    <span>Ver Projeto</span>
                  </a>
                  <a
                    href="https://github.com/aldemirsalesdev/resumind"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/5 border border-white/15 hover:border-white/30 text-white font-mono text-xs rounded transition-all"
                  >
                    <Github size={13} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-3xl">
                Plataforma Full Stack para análise e otimização de currículos utilizando Inteligência Artificial e critérios inspirados em sistemas ATS.
              </p>
            </div>

            {/* Featured Main Real Screenshot (Hero) */}
            <div className="border border-white/15 rounded-lg overflow-hidden bg-[#050507] shadow-xl">
              <div className="px-3.5 py-2 bg-[#121215] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                  <span className="text-white/30 ml-1">|</span>
                  <span className="text-white/80 font-sans">resumind.site</span>
                </div>
                <span className="text-white/40">Captura Real do Projeto</span>
              </div>

              <div className="relative group bg-[#08080a] min-h-[260px] flex items-center justify-center p-2">
                <img
                  src="/resumind-landing.png"
                  alt="Resumind Landing Page Real Capture"
                  className="w-full h-auto object-cover rounded"
                  onError={(e) => {
                    // Fallback visual display if real screenshot hasn't been placed in /public/ yet
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector('.img-missing-banner')) {
                      const div = document.createElement('div');
                      div.className = 'img-missing-banner p-8 text-center space-y-3 font-mono text-xs text-white/70';
                      div.innerHTML = `
                        <div class="w-10 h-10 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60">
                          📷
                        </div>
                        <p class="font-bold text-white">Screenshot Real da Landing Page</p>
                        <p class="text-text-muted max-w-md mx-auto text-[11px]">
                          Para exibir a imagem real neste espaço, envie o arquivo <code class="text-white bg-white/10 px-1 py-0.5 rounded">resumind-landing.png</code> para a pasta <code class="text-white bg-white/10 px-1 py-0.5 rounded">/public/</code>.
                        </p>
                      `;
                      parent.appendChild(div);
                    }
                  }}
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
                    Galeria de Capturas Reais
                  </h2>
                  <p className="text-xs text-white/70 mt-0.5">
                    Visualização direta das interfaces originais do projeto Resumind.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-white/40 hidden sm:inline">{galleryItems.length} Capturas do Projeto</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {galleryItems.map((img, index) => (
                  <div
                    key={img.title}
                    onClick={() => setSelectedGalleryImg({ title: img.title, src: img.fallbackSrc })}
                    className="group cursor-pointer bg-[#0e0e11] border border-white/10 hover:border-white/30 rounded-lg overflow-hidden transition-all duration-200"
                  >
                    <div className="relative aspect-video bg-[#050507] flex items-center justify-center overflow-hidden p-1">
                      <img
                        src={img.fallbackSrc}
                        alt={`Resumind - ${img.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-sm"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const parent = e.currentTarget.parentElement;
                          if (parent && !parent.querySelector('.img-slot-placeholder')) {
                            const div = document.createElement('div');
                            div.className = 'img-slot-placeholder p-4 text-center space-y-1 font-mono text-[11px] text-white/50';
                            div.innerHTML = `
                              <div class="text-white/40 font-bold mb-1">📷 Screenshot Real</div>
                              <div class="text-white/80 font-medium">${img.title}</div>
                              <div class="text-[9px] text-white/40">/public/${img.filename}</div>
                            `;
                            parent.appendChild(div);
                          }
                        }}
                      />
                    </div>
                    <div className="p-2.5 bg-[#121215] border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs font-medium text-white/90">
                        {index + 1}. {img.title}
                      </span>
                      <span className="text-[10px] font-mono text-white/40 group-hover:text-white transition-colors">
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
                  Sobre o Projeto
                </h2>
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <p className="text-sm text-white/90 leading-relaxed font-sans">
                    O Resumind foi criado e desenvolvido por <strong className="text-white font-semibold">Aldemir Sales</strong> para ajudar candidatos a identificarem problemas que podem impedir seus currículos de passarem pelos filtros automáticos utilizados por sistemas ATS.
                  </p>
                </div>
              </section>
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <h3 className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                    Problema real
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Muitos profissionais qualificados são desqualificados prematuramente por robôs de recrutamento (ATS) devido a falhas na estrutura do arquivo, termos ausentes ou erros de formatação que dificultam a leitura dos dados.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-lg space-y-2">
                  <h3 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    A Solução
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Uma plataforma desenvolvida para extrair o texto do currículo em PDF/DOCX, analisar compatibilidades e calcular uma nota objetiva com feedbacks práticos para otimizar a aprovação na triagem inicial.
                  </p>
                </div>
              </section>

              {/* TECNOLOGIAS CATEGORIZADAS */}
              <section className="space-y-4">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  Tecnologias
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {techCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <div key={cat.title} className="p-3.5 bg-white/5 border border-white/10 rounded-lg space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono text-white/80 font-semibold">
                          <Icon size={14} className="text-white/80" />
                          <span>{cat.title}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cat.skills.map((skill) => (
                            <span 
                              key={skill} 
                              className="px-2 py-0.5 text-[11px] font-mono rounded border bg-white/5 border-white/10 text-white font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* FUNCIONALIDADES */}
              <section className="space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  Funcionalidades
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {featuresList.map((item) => (
                    <div 
                      key={item}
                      className="flex items-center gap-2 p-2.5 bg-white/5 border border-white/10 rounded text-xs sm:text-sm text-white/90"
                    >
                      <CheckCircle2 size={14} className="text-white/80 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* APRENDIZADOS */}
              <section className="space-y-2">
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 font-bold">
                  Aprendizados
                </h2>
                <div className="p-4 bg-white/5 border border-white/15 rounded-lg text-xs sm:text-sm text-white/95 leading-relaxed font-sans">
                  "Durante o desenvolvimento utilizei Inteligência Artificial como ferramenta de apoio para pesquisas, validação de ideias e revisão de implementações. Toda a arquitetura, desenvolvimento, testes e evolução do projeto passaram pelas minhas decisões."
                </div>
              </section>
            </div>
          )}

        </div>
      </div>

      {/* Lightbox Modal for Gallery Images */}
      {selectedGalleryImg && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <button
            onClick={() => setSelectedGalleryImg(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-white/10 rounded-full cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="max-w-4xl max-h-[90vh] space-y-2 text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedGalleryImg.src}
              alt={selectedGalleryImg.title}
              className="max-w-full max-h-[80vh] object-contain rounded border border-white/20 shadow-2xl mx-auto"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent && !parent.querySelector('.lightbox-fallback')) {
                  const div = document.createElement('div');
                  div.className = 'lightbox-fallback p-8 bg-[#121215] border border-white/20 rounded text-center space-y-2 font-mono text-xs';
                  div.innerHTML = `
                    <div class="text-white font-bold text-sm">${selectedGalleryImg.title}</div>
                    <p class="text-text-muted">Aguardando envio da imagem real para a pasta <code class="text-white">/public/</code></p>
                  `;
                  parent.appendChild(div);
                }
              }}
            />
            <p className="text-xs font-mono text-white/80 font-medium">
              {selectedGalleryImg.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
