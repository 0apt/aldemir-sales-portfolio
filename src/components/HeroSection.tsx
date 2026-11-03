import React from 'react';
import { 
  ArrowDown, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  GraduationCap 
} from 'lucide-react';
import { TechIcon } from './TechIcon';
import FadeInUp from './FadeInUp';

interface HeroSectionProps {
  avatarUrl: string;
  onExploreProjects: () => void;
}

export default function HeroSection({ avatarUrl, onExploreProjects }: HeroSectionProps) {
  const technologies = [
    { name: 'Python', key: 'python', url: 'https://www.python.org/' },
    { name: 'MySQL', key: 'mysql', url: 'https://www.mysql.com/' },
    { name: 'Node.js', key: 'nodejs', url: 'https://nodejs.org/' },
    { name: 'TypeScript', key: 'typescript', url: 'https://www.typescriptlang.org/' },
    { name: 'HTML5', key: 'html5', url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTML' },
    { name: 'Git', key: 'git', url: 'https://git-scm.com/' },
  ];

  return (
    <section id="home" className="relative pt-10 sm:pt-16 pb-16 overflow-hidden">
      
      {/* Background Matrix, Ambient Radial Light & Tech Grid */}
      <div 
        className="w-full h-full absolute inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,#27272a20_1px,transparent_1px),linear-gradient(to_bottom,#27272a20_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />
      <div 
        className="w-[500px] h-[320px] absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none -z-10 bg-emerald-500/10 blur-[130px] rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-7">
        
        {/* Top Status Beacon */}
        <FadeInUp delay={0.05} yOffset={16}>
          <div className="inline-flex items-center gap-2 text-xs text-zinc-200 bg-zinc-900/90 py-1.5 px-4 rounded-full border border-zinc-700/80 shadow-lg backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="font-consolas text-emerald-400 font-bold">$ ready_for_work</span>
            <span className="text-zinc-600 select-none">|</span>
            <span className="text-white font-medium">Disponível para Projetos</span>
          </div>
        </FadeInUp>

        {/* Definitive Identity Showcase — Single Authoritative Hub */}
        <FadeInUp delay={0.12} yOffset={20}>
          <div className="flex flex-col items-center gap-4 pt-1">
            {/* Avatar with Tech Accent Ring */}
            <div className="relative group">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-b from-zinc-600 to-zinc-900 border border-zinc-700 shadow-2xl transition-transform duration-300 group-hover:scale-105">
                <img
                  src={avatarUrl}
                  alt="Aldemir Sales"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/239443728?v=4';
                  }}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <span 
                className="absolute bottom-1.5 right-1.5 w-4 h-4 bg-emerald-400 border-2 border-black rounded-full shadow-md" 
                title="Disponível"
              />
            </div>

            {/* Name & Academic Credentials */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
                Aldemir Sales
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base text-zinc-200 font-medium">
                <span className="text-white font-semibold">Desenvolvedor Full Stack em Formação</span>
                <span className="text-zinc-600 select-none">•</span>
                <span className="text-emerald-400 flex items-center gap-1 font-medium">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Análise e Desenvolvimento de Sistemas • UniCesumar (EAD)</span>
                </span>
                <span className="text-zinc-600 select-none">•</span>
                <span className="text-zinc-300 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>Rio de Janeiro, Brasil</span>
                </span>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Objective-Focused Bio */}
        <FadeInUp delay={0.18} yOffset={20}>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-300 leading-relaxed font-normal px-2">
            Desenvolvo soluções sob medida com foco em <strong className="text-white font-semibold">resolver problemas do dia a dia e atender às demandas de clientes</strong>, priorizando código limpo, persistência estruturada e fluxo de desenvolvimento acelerado com auxílio de Inteligência Artificial.
          </p>
        </FadeInUp>

        {/* Laser-Aligned Action Buttons */}
        <FadeInUp delay={0.24} yOffset={20}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onExploreProjects();
              }}
              className="h-11 px-6 rounded-full bg-white text-black font-bold text-xs sm:text-sm hover:bg-zinc-200 border border-white transition-all shadow-lg active:scale-95 inline-flex items-center justify-center gap-2 shrink-0 leading-none cursor-pointer"
            >
              <span>Ver Meus Projetos</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </a>

            <a
              href="#contacts"
              className="h-11 px-6 rounded-full bg-zinc-900 border border-zinc-700 text-white font-bold text-xs sm:text-sm hover:bg-zinc-800 hover:border-zinc-500 transition-all active:scale-95 inline-flex items-center justify-center gap-2 shrink-0 leading-none cursor-pointer"
            >
              <span>Falar Comigo</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/aldemirsalesdev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Aldemir Sales"
                className="w-11 h-11 shrink-0 border border-zinc-700 bg-zinc-900 flex items-center justify-center rounded-full transition-all hover:border-white hover:bg-zinc-800 text-white cursor-pointer shadow-sm active:scale-95"
              >
                <Github className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="https://linkedin.com/in/aldemirsales"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Aldemir Sales"
                className="w-11 h-11 shrink-0 border border-zinc-700 bg-zinc-900 flex items-center justify-center rounded-full transition-all hover:border-white hover:bg-zinc-800 text-white cursor-pointer shadow-sm active:scale-95"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="mailto:aldemirsalesmoreira@gmail.com"
                aria-label="Enviar E-mail para Aldemir Sales"
                className="w-11 h-11 shrink-0 border border-zinc-700 bg-zinc-900 flex items-center justify-center rounded-full transition-all hover:border-white hover:bg-zinc-800 text-white cursor-pointer shadow-sm active:scale-95"
              >
                <Mail className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </FadeInUp>

        {/* Technologies Visual Interactive Showcase — Large Logos, Floating Tooltip Balloon & Click Redirect */}
        <FadeInUp delay={0.36} yOffset={24}>
          <div className="pt-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="font-consolas text-xs text-emerald-400 font-bold tracking-wider uppercase">
                $ cat tech_stack.txt
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-4 rounded-3xl bg-zinc-950/80 border border-zinc-800/80 shadow-2xl backdrop-blur-sm">
              {technologies.map((tech) => (
                <a
                  key={tech.name}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tech.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-400 hover:bg-zinc-800 shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group relative cursor-pointer"
                >
                  {/* Floating Tooltip Balloon */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 group-hover:-top-12 transition-all duration-200 z-40 flex flex-col items-center whitespace-nowrap">
                    <div className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 shadow-2xl text-white text-xs font-sans font-semibold">
                      {tech.name}
                    </div>
                    <div className="w-1.5 h-1.5 bg-zinc-900 border-r border-b border-zinc-700 rotate-45 -mt-1" />
                  </div>

                  {/* Large Logo — Rendered without any text beside or beneath */}
                  <TechIcon name={tech.key} className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </FadeInUp>

      </div>
    </section>
  );
}
