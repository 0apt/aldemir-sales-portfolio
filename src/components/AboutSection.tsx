import React from 'react';
import { 
  Terminal, 
  Database, 
  Cpu, 
  Layers
} from 'lucide-react';
import { TechBadge } from './TechIcon';
import FadeInUp from './FadeInUp';

export default function AboutSection() {
  const pillars = [
    {
      number: '01',
      title: 'Desenvolvimento Back-end com Python',
      domain: 'Back-end & Lógica de Negócios',
      description: 'Construção de rotinas no servidor, manipulação de dados estruturados e implementação de regras de negócios em Python para resolver demandas reais de clientes e aplicações corporativas.',
      icon: Terminal,
      tags: ['Python', 'Back-end', 'Regras de Negócio', 'Tratamento de Dados']
    },
    {
      number: '02',
      title: 'Aplicações Web com TypeScript e HTML5',
      domain: 'Front-end & Interfaces',
      description: 'Construção de interfaces web modernas e 100% responsivas combinando a tipagem estrita do TypeScript à semântica estrutural do HTML5, consumindo dados do back-end para entregar layouts limpos e fluidos.',
      icon: Layers,
      tags: ['TypeScript', 'HTML5', 'Design Responsivo', 'Web Semântica']
    },
    {
      number: '03',
      title: 'Banco de Dados Relacional & MySQL',
      domain: 'Modelagem & Persistência de Dados',
      description: 'Estruturação completa de dados em MySQL com integridade referencial, normalização de tabelas, relacionamentos (1:N, N:N), chaves primárias/estrangeiras e consultas DQL/DML estruturadas.',
      icon: Database,
      tags: ['MySQL', 'SQL Relacional', 'Modelagem de Dados', 'Consultas Otimizadas']
    },
    {
      number: '04',
      title: 'Consumo & Integração de APIs com Node.js',
      domain: 'Back-end & Integrações',
      description: 'Consumo prático de APIs prontas e serviços externos em Node.js, realizando requisições HTTP, tratamento de respostas JSON, integração com provedores terceiros e conexão com banco de dados MySQL.',
      icon: Cpu,
      tags: ['Node.js', 'Consumo de APIs', 'Integração de Serviços', 'JSON & REST']
    }
  ];

  return (
    <section id="about-me" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 scroll-mt-20 overflow-hidden">
      
      {/* Dev Header Badge in Consolas */}
      <FadeInUp delay={0.05} yOffset={16}>
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-200 bg-zinc-900 py-1.5 px-4 rounded-full border border-zinc-700 shadow-md">
            <span className="font-consolas text-emerald-400 font-bold">// 01</span>
            <span className="text-zinc-500 select-none">|</span>
            <span className="font-semibold text-white">Especialidades & Habilidades</span>
          </div>
        </div>

        {/* High-Contrast Section Title */}
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Especialidades Técnicas
          </h2>
          <p className="font-consolas text-xs sm:text-sm text-emerald-400 font-medium">
            const focus = ["Full Stack em Formação", "Base em Back-end & MySQL", "Aplicações Web com IA"];
          </p>
        </div>
      </FadeInUp>

      {/* Grid 2x2: Sóbrio, consistente e sem arco-íris */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((pillar, pIdx) => {
          const Icon = pillar.icon;

          return (
            <FadeInUp 
              key={pillar.number} 
              delay={0.1 + pIdx * 0.08} 
              yOffset={20}
              className="h-full"
            >
              <div 
                className="h-full rounded-2xl bg-zinc-950 p-6 sm:p-7 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between space-y-5 shadow-xl group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 shrink-0 group-hover:border-zinc-700 group-hover:text-emerald-400 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-consolas text-xs text-zinc-400 font-semibold mb-1 flex items-center gap-1.5 flex-wrap">
                        <span className="text-emerald-400 font-bold">// {pillar.number}</span>
                        <span className="text-zinc-600 select-none">-</span>
                        <span className="text-zinc-300 font-medium">{pillar.domain}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Tech Badges with Official Logos */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-800/80">
                  {pillar.tags.map((tag, tIdx) => (
                    <TechBadge key={tIdx} label={tag} size="sm" />
                  ))}
                </div>
              </div>
            </FadeInUp>
          );
        })}
      </div>

    </section>
  );
}
