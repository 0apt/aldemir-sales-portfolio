/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  User,
  Code2,
  ChevronRight,
  Terminal,
  ExternalLink,
  Shield,
  Cpu,
  Lock,
  Server,
  Copy,
  Check,
  FileText,
  Eye,
  Sparkles
} from 'lucide-react';
import TechBackground from './components/TechBackground';
import TerminalDrawer from './components/TerminalDrawer';
import ResumindPreviewModal from './components/ResumindPreviewModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'presentation' | 'details'>('presentation');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const openPreview = (tab: 'presentation' | 'details' = 'presentation') => {
    setPreviewTab(tab);
    setIsPreviewOpen(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('aldemirsalesmoreira@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-bg text-text font-sans">
      {/* Tech Background with watermarked Linux, </>, Cybersec & Dev icons */}
      <TechBackground />

      <TerminalDrawer 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
        onOpenResumind={() => openPreview('presentation')}
      />

      <ResumindPreviewModal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        initialTab={previewTab}
      />

      <div className="relative z-10 min-h-screen max-w-5xl mx-auto p-4 md:p-12 space-y-8 overflow-x-hidden">
        {/* Top Header Bar with Integrated CLI Trigger */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[10px] font-mono text-text-muted">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            <span className="text-white font-medium">aldemirsales.dev</span>
            <span className="hidden sm:inline text-white/40">| Linux Shell & Back-end</span>
          </div>
          <button
            onClick={() => setIsTerminalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/15 hover:border-white/40 text-white rounded transition-all cursor-pointer hover:bg-white/10"
            title="Abrir Terminal CLI Interativo"
          >
            <Terminal size={12} className="text-white/80" />
            <span>Terminal CLI</span>
          </button>
        </div>

        {/* Header Section */}
        <header className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 simple-card flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="relative">
              <div className="w-32 h-32 border-2 border-border overflow-hidden bg-white/5">
                <img 
                  src="https://img.lightshot.app/96VDoqSDSBy-qj4LcWv4qQ.png" 
                  alt="Aldemir Sales" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_10%] grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-bg border border-border/80 px-2.5 py-0.5 flex items-center gap-1.5 rounded">
                <span className="w-1.5 h-1.5 bg-white/80 rounded-full" />
                <span className="text-[9px] font-mono text-white/90 uppercase tracking-widest font-medium">Online</span>
              </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-text-muted font-mono text-[10px] tracking-widest uppercase">
                <Terminal size={12} className="text-white" />
                <span>Back-end_&_Web_Developer</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                <span className="text-text-muted/40">&lt;</span>
                <span>Aldemir Sales</span><span className="text-white animate-blink">|</span>
                <span className="text-text-muted/40">/&gt;</span>
              </h1>

              <p className="text-text-muted text-sm leading-relaxed max-w-md">
                Estudante do 3º período de ADS, focado no desenvolvimento de aplicações web e back-end escaláveis, APIs REST, integração de sistemas e administração Linux.
              </p>

              <div className="flex items-center justify-center md:justify-start gap-4 font-mono text-[10px]">
                <div className="flex items-center gap-1.5 text-white">
                  <MapPin size={12} className="text-white" />
                  <span className="text-white">Rio de Janeiro, Brasil</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action / Focus Cards */}
          <div className="flex flex-col gap-4">
            {/* Status Card */}
            <div className="simple-card flex-1 flex flex-col justify-center space-y-1 p-5 border-white/10 hover:border-white/25 transition-all">
              <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase">CURRENT_STATUS</span>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                Open to Work
              </h3>
            </div>

            {/* Main Focus Card */}
            <div className="simple-card flex-1 flex flex-col justify-center space-y-1 p-5 border-white/10 hover:border-white/25 transition-all">
              <span className="text-[9px] font-mono tracking-widest text-text-muted uppercase">MAIN_FOCUS</span>
              <h3 className="text-sm font-bold text-white leading-snug">
                Desenvolvimento Web & APIs REST
              </h3>
            </div>
          </div>
        </header>

        {/* Navigation - Simplified tabs */}
        <nav className="flex flex-wrap items-center gap-4 md:gap-8 border-b border-border font-mono text-[10px] md:text-xs">
          {['about', 'experience', 'projects', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-1 relative transition-colors uppercase tracking-widest ${activeTab === tab ? 'text-white font-bold' : 'text-text-muted hover:text-white'}`}
            >
              {`{${tab}}`}
              {activeTab === tab && (
                <motion.div 
                  layoutId="navTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                />
              )}
            </button>
          ))}
        </nav>

      {/* Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6 w-full overflow-hidden">
          {activeTab === 'about' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 w-full"
            >
              {/* Technical Skills & Stack */}
              <section className="simple-card space-y-6">
                <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Habilidades Técnicas</h2>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-white/90 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                      <Code2 size={12} className="text-white" /> Desenvolvimento & Back-end
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Python', 'TypeScript', 'JavaScript', 'Node.js', 'APIs REST', 'React'].map((item) => (
                        <div key={item} className="px-3 py-1 bg-white/5 border border-white/10 font-mono text-[11px] text-white hover:border-white/30 transition-all">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-white/90 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                      <Server size={12} className="text-white" /> Cloud & Infraestrutura
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['AWS', 'Firebase (Auth & Firestore)', 'Git', 'GitHub', 'Git Flow', 'n8n'].map((item) => (
                        <div key={item} className="px-3 py-1 bg-white/5 border border-white/10 font-mono text-[11px] text-white hover:border-white/30 transition-all">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-white/90 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                      <Shield size={12} className="text-white" /> Linux & Segurança Aplicada
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Linux (Servidores & Shell)', 'Segurança da Informação', 'Controle de Acesso', 'HTTP/HTTPS & Redes'].map((item) => (
                        <div key={item} className="px-3 py-1 bg-white/5 border border-white/10 font-mono text-[11px] text-white hover:border-white/30 transition-all">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Education */}
              <section className="simple-card space-y-6">
                <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Formação Acadêmica</h2>
                <div className="space-y-6">
                  <div className="space-y-1 border-l-2 border-white/20 pl-4">
                    <h3 className="text-lg font-bold">Análise e Desenvolvimento de Sistemas</h3>
                    <p className="text-text-muted text-sm">UniCesumar EAD (3º Período)</p>
                    <p className="text-[10px] font-mono text-text-muted/60 mt-2">Fev 2025 — Ago 2027 (Previsão)</p>
                  </div>
                  <div className="space-y-1 border-l-2 border-border pl-4">
                    <h3 className="text-lg font-bold">Ensino Médio Completo</h3>
                    <p className="text-text-muted text-sm">CE Fidélis Medeiros</p>
                    <p className="text-[10px] font-mono text-text-muted/60 mt-2">Concluído em Nov 2023</p>
                  </div>
                </div>
              </section>

              {/* Cursos e Certificações */}
              <section className="simple-card space-y-6">
                <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Cursos & Certificações</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training & Certification (Jul 2026)' },
                    { title: 'Google IT Support Professional Certificate', issuer: 'Google / Coursera (180h)' },
                    { title: 'Google AI Professional Certificate', issuer: 'Google / Coursera (120h)' },
                    { title: 'Fundamentos de IA Generativa com Bedrock', issuer: 'Nexa / AWS (9h)' },
                    { title: 'Lógica de Programação', issuer: 'Blip (26h)' },
                    { title: 'Formação Administrativa', issuer: 'CIEE RJ (Mar 2025 — Jul 2026)' },
                    { title: 'Microsoft 365 - Curso POP', issuer: 'Presencial (210h)' }
                  ].map((cert, index) => (
                    <div key={index} className="p-3 bg-white/5 border border-border/80 rounded space-y-1">
                      <h4 className="text-xs font-bold text-white">{cert.title}</h4>
                      <p className="text-[10px] font-mono text-text-muted">{cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'experience' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 w-full"
            >
              <section className="simple-card space-y-6">
                <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Experiência Profissional</h2>
                <div className="space-y-8">
                  {/* VELLOR IT */}
                  <div className="border-l-2 border-white/20 pl-6 space-y-3 relative">
                    <div className="absolute w-2.5 h-2.5 bg-white -left-[6px] top-1.5 rounded-full" />
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white">Co-Founder | Back-end & Systems Analysis</h3>
                      <p className="text-[11px] font-mono text-white/80">VELLOR IT • Autônomo (Remoto, Rio de Janeiro)</p>
                      <p className="text-[10px] font-mono text-text-muted">Jun 2026 — Presente</p>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Co-Founder da VELLOR IT, startup voltada ao desenvolvimento de sistemas, plataformas web e soluções de automação para empresas. Atuo no back-end e arquitetura de sistemas, estruturação de soluções, organização e direcionamento técnico de projetos.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['Back-end', 'Análise de Sistemas', 'Automação', 'CRM/ERP', 'Soluções Digitais'].map(skill => (
                        <span key={skill} className="px-2 py-0.5 bg-white/5 border border-border text-[9px] font-mono text-text-muted uppercase">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Águas do Rio */}
                  <div className="border-l-2 border-white/20 pl-6 space-y-3 relative">
                    <div className="absolute w-2.5 h-2.5 bg-white -left-[6px] top-1.5 rounded-full" />
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white">Jovem Aprendiz Administrativo - Responsabilidade Social</h3>
                      <p className="text-[11px] font-mono text-white/80">Águas do Rio (Aegea) • Presencial (Rio de Janeiro, RJ)</p>
                      <p className="text-[10px] font-mono text-text-muted">Mar 2025 — Presente</p>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Atuação na gestão, integridade e análise de dados para suporte em apresentações gerenciais. Atividades administrativas de comunicação institucional e participação em ações de campo para coleta de indicadores e relacionamento comunitário.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['Gestão & Análise de Dados', 'Microsoft Office', 'Suporte Administrativo', 'Indicadores'].map(skill => (
                        <span key={skill} className="px-2 py-0.5 bg-white/5 border border-border text-[9px] font-mono text-text-muted uppercase">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 w-full"
            >
              {/* Resumind Project */}
              <section 
                className="simple-card space-y-4 hover:border-white/30 transition-all cursor-pointer group/card"
                onClick={() => openPreview('presentation')}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white group-hover/card:text-white transition-colors truncate">Resumind | Análise ATS</h3>
                    </div>
                    <p className="text-[10px] font-mono text-text-muted uppercase tracking-widest mt-0.5 truncate">Plataforma Full Stack & AI</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button 
                      onClick={() => openPreview('presentation')}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-black hover:bg-white/90 transition-all text-xs font-semibold rounded cursor-pointer shadow-sm shrink-0"
                    >
                      <Eye size={13} />
                      <span className="whitespace-nowrap">Ver Apresentação</span>
                    </button>
                    <a 
                      href="https://github.com/aldemirsalesdev/resumind" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-1.5 text-white/70 hover:text-white transition-colors shrink-0" 
                      title="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a 
                      href="https://resumind.site" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-1.5 text-white/70 hover:text-white transition-colors shrink-0" 
                      title="Website"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Clean Frame Preview */}
                <div className="relative rounded-lg border border-white/10 overflow-hidden bg-[#050507]">
                  <div className="px-3 py-1.5 bg-[#121215] border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/80" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                      <span className="text-white/40 ml-1 font-sans">resumind.site</span>
                    </div>
                    <span className="text-white/40 font-mono">Clique para ver apresentação completa →</span>
                  </div>
                  <img 
                    src="/resumind-landing.png" 
                    alt="Resumind Landing Page Preview" 
                    className="w-full h-auto object-cover group-hover/card:scale-[1.01] transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent && !parent.querySelector('.app-img-fallback')) {
                        const div = document.createElement('div');
                        div.className = 'app-img-fallback p-8 text-center space-y-2 font-mono text-xs text-white/60';
                        div.innerHTML = `
                          <div class="text-white font-bold">📷 Captura Real da Landing Page</div>
                          <div class="text-[10px] text-text-muted">Aguardando envio do arquivo /public/resumind-landing.png</div>
                        `;
                        parent.appendChild(div);
                      }
                    }}
                  />
                </div>

                <p className="text-sm text-text-muted leading-relaxed">
                  Plataforma Full Stack para análise e otimização de currículos utilizando Inteligência Artificial e critérios inspirados em sistemas ATS.
                </p>

                <div className="pt-3 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest block font-semibold">Tecnologias</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['React', 'TypeScript', 'Node.js', 'Express', 'Python', 'Gemini API', 'Groq', 'Firebase'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-white font-medium rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
              <section className="simple-card space-y-6 group hover:border-white/30 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold">Sistema de Gerenciamento de Livros</h3>
                    <p className="text-[10px] font-mono text-text-muted uppercase tracking-widest">Academic Project — UniCesumar (ADS)</p>
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/aldemirsalesdev/sistema-de-acervo-em-c" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80 transition-colors">
                      <Github size={18} className="text-white" />
                    </a>
                    <a href="https://github.com/aldemirsalesdev/sistema-de-acervo-em-c" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80 transition-colors">
                      <ExternalLink size={18} className="text-white" />
                    </a>
                  </div>
                </div>

                <p className="text-sm text-text-muted leading-relaxed">
                  Sistema desenvolvido em linguagem C para cadastro, listagem, pesquisa e ordenação de livros em um acervo. 
                  Projeto avaliado com nota máxima, aplicando conceitos fundamentais de algoritmos e estruturas de dados.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/50">
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono text-white uppercase tracking-widest">Funcionalidades</h4>
                    <ul className="text-[11px] text-text-muted space-y-2">
                      <li className="flex items-center gap-2">• Cadastro de até 20 livros</li>
                      <li className="flex items-center gap-2">• Pesquisa binária/sequencial por código</li>
                      <li className="flex items-center gap-2">• Ordenação por ano (Bubble Sort)</li>
                      <li className="flex items-center gap-2">• Menu interativo via terminal</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono text-white uppercase tracking-widest">Conceitos Aplicados</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Linguagem C', 'Structs', 'Vetores', 'Bubble Sort', 'string.h'].map(tag => (
                        <span key={tag} className="px-2 py-1 bg-white/5 border border-border text-[9px] font-mono text-text-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 w-full"
            >
              <section className="simple-card space-y-5">
                <div>
                  <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Contact_Me</h2>
                  <p className="text-sm text-text-muted mt-1">
                    Sinta-se à vontade para entrar em contato para oportunidades, conexões ou colaborações.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {/* Email */}
                  <div className="p-3.5 border border-border/80 hover:border-white/40 transition-colors flex items-center justify-between text-white bg-white/5 rounded">
                    <a href="mailto:aldemirsalesmoreira@gmail.com" className="flex items-center gap-3 min-w-0">
                      <Mail size={16} className="text-white shrink-0" />
                      <span className="text-xs font-mono text-white font-medium truncate">aldemirsalesmoreira@gmail.com</span>
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 text-[10px] font-mono text-white rounded transition-all shrink-0 ml-2 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={12} className="text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} className="text-white" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a 
                    href="https://www.linkedin.com/in/aldemirsales/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3.5 border border-border/80 hover:border-white/40 transition-colors flex items-center justify-between text-white bg-white/5 rounded group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin size={16} className="text-white shrink-0" />
                      <span className="text-xs font-mono text-white font-medium truncate">linkedin.com/in/aldemirsales</span>
                    </div>
                    <ExternalLink size={13} className="text-white/60 group-hover:text-white transition-colors shrink-0 ml-2" />
                  </a>

                  {/* GitHub */}
                  <a 
                    href="https://github.com/aldemirsalesdev" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3.5 border border-border/80 hover:border-white/40 transition-colors flex items-center justify-between text-white bg-white/5 rounded group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Github size={16} className="text-white shrink-0" />
                      <span className="text-xs font-mono text-white font-medium truncate">github.com/aldemirsalesdev</span>
                    </div>
                    <ExternalLink size={13} className="text-white/60 group-hover:text-white transition-colors shrink-0 ml-2" />
                  </a>
                </div>
              </section>
            </motion.div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className="simple-card space-y-4">
            <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Idiomas</h2>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div>
                  <span className="text-white font-medium block">Português</span>
                  <span className="text-[10px] text-text-muted block">Língua Materna</span>
                </div>
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/90 text-[10px] rounded font-mono whitespace-nowrap">
                  Nativo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-white font-medium block">Inglês</span>
                  <span className="text-[10px] text-text-muted block">Leitura Técnica</span>
                </div>
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/90 text-[10px] rounded font-mono whitespace-nowrap">
                  Básico
                </span>
              </div>
            </div>
          </section>

          <section className="simple-card space-y-4">
            <h2 className="text-[10px] font-mono tracking-[0.3em] text-text-muted uppercase font-bold">Soft Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['Trabalho em equipe', 'Capacidade analítica', 'Organização', 'Comunicação', 'Resolução de problemas', 'Proatividade'].map((skill) => (
                <span key={skill} className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-white font-medium hover:border-white/30 transition-all">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="pt-12 pb-12 border-t border-border flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="text-[9px] font-mono text-text-muted tracking-[0.2em] uppercase">
          © 2026 <span className="text-white">Aldemir Sales</span> — Todos os direitos reservados
        </div>
      </footer>
      </div>
    </div>
  );
}
