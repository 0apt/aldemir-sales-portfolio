import React from 'react';
import FadeInUp from './FadeInUp';

export default function TrajectorySection() {
  const certifications = [
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS Training & Certification (6h)'
    },
    {
      title: 'Google IT Support Professional Certificate',
      issuer: 'Google / Coursera (180h)'
    },
    {
      title: 'Google AI Professional Certificate',
      issuer: 'Google / Coursera (120h)'
    },
    {
      title: 'Fundamentos de IA Generativa com Bedrock',
      issuer: 'Nexa / AWS (9h)'
    },
    {
      title: 'Lógica de Programação',
      issuer: 'Blip (26h)'
    },
    {
      title: 'Formação Administrativa',
      issuer: 'CIEE RJ (Mar 2024 - Jul 2024)'
    },
    {
      title: 'Microsoft 365 - Curso POP',
      issuer: 'Presencial (210h)'
    }
  ];

  const collegeSubjects = [
    'DESENVOLVIMENTO WEB',
    'HTML & CSS',
    'PYTHON',
    'JAVA',
    'BANCO DE DADOS',
    'LÓGICA DE PROGRAMAÇÃO'
  ];

  const softSkills = [
    'Trabalho em equipe',
    'Capacidade analítica',
    'Organização',
    'Comunicação',
    'Resolução de problemas',
    'Proatividade'
  ];

  return (
    <section id="trajectory" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 scroll-mt-20 overflow-hidden">
      
      {/* Dev Header Badge */}
      <FadeInUp delay={0.05} yOffset={16}>
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-200 bg-zinc-900 py-1.5 px-4 rounded-full border border-zinc-700 shadow-md">
            <span className="font-consolas text-emerald-400 font-bold">// 03</span>
            <span className="text-zinc-500 select-none">|</span>
            <span className="font-semibold text-white">Trajetória, Formação & Qualificações</span>
          </div>
        </div>

        {/* High-Contrast Section Title */}
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Trajetória & Qualificações
          </h2>
          <p className="font-consolas text-xs sm:text-sm text-emerald-400 font-medium">
            $ cat ~/profile/trajectory.json
          </p>
        </div>
      </FadeInUp>

      {/* Block 1: Experiência Profissional & Formação Acadêmica Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 items-stretch">
        
        {/* 1. Experiência Profissional */}
        <FadeInUp delay={0.1} yOffset={20}>
          <div className="h-full bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-zinc-700 transition-colors flex flex-col justify-between">
            <div>
              <div className="mb-4 pb-3 border-b border-zinc-800">
                <h3 className="font-consolas text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Experiência Profissional
                </h3>
              </div>

              {/* Timeline Entry */}
              <div className="relative pl-5 sm:pl-6 border-l-2 border-zinc-800 ml-1.5 sm:ml-2 space-y-2.5">
                <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-white ring-4 ring-zinc-950" />

                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                    Jovem Aprendiz Administrativo - Responsabilidade Social
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 font-medium mt-0.5">
                    Águas do Rio (Aegea) • Presencial (Rio de Janeiro, RJ)
                  </p>
                  <p className="font-consolas text-xs text-zinc-400 mt-1">
                    Março - Agosto • Concluído
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-1">
                  Atuação na gestão, integridade e análise de dados para suporte em apresentações gerenciais. Atividades administrativas de comunicação institucional e participação em ações de campo para coleta de indicadores e relacionamento comunitário.
                </p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-1.5 pt-4 pl-7">
              {['GESTÃO & ANÁLISE DE DADOS', 'MICROSOFT OFFICE', 'SUPORTE ADMINISTRATIVO', 'INDICADORES'].map((badge) => (
                <span
                  key={badge}
                  className="font-consolas text-[10px] sm:text-[11px] text-zinc-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded tracking-wide font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </FadeInUp>

        {/* 2. Formação Acadêmica */}
        <FadeInUp delay={0.16} yOffset={20}>
          <div className="h-full bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-zinc-700 transition-colors flex flex-col justify-between">
            <div>
              <div className="mb-4 pb-3 border-b border-zinc-800">
                <h3 className="font-consolas text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Formação Acadêmica
                </h3>
              </div>

              {/* Timeline Entry */}
              <div className="relative pl-5 sm:pl-6 border-l-2 border-zinc-800 ml-1.5 sm:ml-2 space-y-2.5">
                <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-white ring-4 ring-zinc-950" />

                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                    Superior de Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 font-medium mt-0.5">
                    UniCesumar • Modalidade EAD
                  </p>
                  <p className="font-consolas text-xs text-zinc-400 mt-1">
                    Previsão: Agosto de 2027
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-1">
                  Graduação tecnológica com foco em desenvolvimento de software, estrutura de dados, banco de dados relacionais e sistemas web.
                </p>
              </div>
            </div>

            {/* Badges: Matérias e Tecnologias da Faculdade */}
            <div className="flex flex-wrap gap-1.5 pt-4 pl-7">
              {collegeSubjects.map((subject) => (
                <span
                  key={subject}
                  className="font-consolas text-[10px] sm:text-[11px] text-zinc-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded tracking-wide font-medium"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </FadeInUp>

      </div>

      {/* Block 2: Cursos & Certificações Reais (Clean Grid) */}
      <FadeInUp delay={0.22} yOffset={20}>
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-7 shadow-xl mb-10 group hover:border-zinc-700 transition-colors">
          <div className="mb-5 pb-3 border-b border-zinc-800">
            <h3 className="font-consolas text-xs sm:text-sm text-zinc-400 font-semibold tracking-widest uppercase">
              Cursos & Certificações
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-zinc-900/70 border border-zinc-800/90 hover:border-zinc-700/90 rounded-xl p-4 sm:p-4.5 transition-all flex flex-col justify-center"
              >
                <h4 className="text-white font-bold text-sm sm:text-base leading-snug">
                  {cert.title}
                </h4>
                <p className="font-consolas text-xs text-zinc-400 mt-1">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* Block 3: Idiomas & Soft Skills (Clean Typography — Sem emojis de IA) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        
        {/* Idiomas */}
        <FadeInUp delay={0.28} yOffset={20}>
          <div className="h-full bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-zinc-700 transition-colors flex flex-col justify-between">
            <div>
              <div className="mb-4 pb-2 border-b border-zinc-800/80">
                <span className="font-consolas text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Idiomas
                </span>
              </div>

              <div className="space-y-3">
                {/* Português */}
                <div className="flex items-center justify-between py-1">
                  <div>
                    <h4 className="text-sm font-bold text-white">Português</h4>
                    <p className="font-consolas text-xs text-zinc-400">Língua Materna</p>
                  </div>
                  <span className="font-consolas text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded font-medium">
                    Nativo
                  </span>
                </div>

                <div className="border-b border-zinc-800/80" />

                {/* Inglês */}
                <div className="flex items-center justify-between py-1">
                  <div>
                    <h4 className="text-sm font-bold text-white">Inglês</h4>
                    <p className="font-consolas text-xs text-zinc-400">Leitura Técnica</p>
                  </div>
                  <span className="font-consolas text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded font-medium">
                    Básico
                  </span>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Soft Skills */}
        <FadeInUp delay={0.34} yOffset={20}>
          <div className="h-full bg-zinc-950 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden group hover:border-zinc-700 transition-colors flex flex-col justify-between">
            <div>
              <div className="mb-4 pb-2 border-b border-zinc-800/80">
                <span className="font-consolas text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  Soft Skills
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="font-consolas text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-3 py-1.5 rounded transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>

      </div>

    </section>
  );
}
