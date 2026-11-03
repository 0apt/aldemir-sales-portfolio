import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  Github, 
  Linkedin, 
  ArrowUpRight
} from 'lucide-react';
import FadeInUp from './FadeInUp';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const primaryEmail = 'aldemirsalesmoreira@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contacts" className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-16 scroll-mt-20 overflow-hidden">
      
      {/* Dev Header Badge */}
      <FadeInUp delay={0.05} yOffset={16}>
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-200 bg-zinc-900 py-1.5 px-4 rounded-full border border-zinc-700 shadow-md">
            <span className="font-consolas text-emerald-400 font-bold">// 04</span>
            <span className="text-zinc-500 select-none">|</span>
            <span className="font-semibold text-white">Contato & Conexão</span>
          </div>
        </div>

        {/* High-Contrast Section Title */}
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Vamos Conversar?
          </h2>
          <p className="font-consolas text-xs sm:text-sm text-emerald-400 font-medium">
            $ ping -c 1 aldemir@developer
          </p>
        </div>
      </FadeInUp>

      {/* Developer Connect Console — Pure Tech, Zero Redundant Avatars */}
      <FadeInUp delay={0.12} yOffset={24}>
        <div className="max-w-2xl mx-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden mb-16">
          
          {/* Console Header Bar */}
          <div className="flex items-center justify-between px-3.5 sm:px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 text-xs font-consolas text-zinc-400 gap-2 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="ml-1 sm:ml-2 text-zinc-300 font-semibold truncate text-[11px] sm:text-xs min-w-0">
                aldemir@connect:~/channels.sh
              </span>
            </div>
            <span className="text-emerald-400 font-bold text-[11px] sm:text-xs whitespace-nowrap shrink-0">
              status: online
            </span>
          </div>

          {/* Console Body */}
          <div className="p-4 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-consolas text-xs text-zinc-500">// Canal Principal de Comunicação</p>
              <div className="p-3.5 sm:p-4 rounded-xl bg-black border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-consolas text-zinc-400 block">E-mail Direto</span>
                    <span className="text-xs sm:text-base font-bold text-white tracking-tight font-consolas select-all break-all sm:break-normal">
                      {primaryEmail}
                    </span>
                  </div>
                </div>

                {/* Laser-Aligned Copy and Send Buttons */}
                <div className="flex items-center gap-2 shrink-0 pt-1 sm:pt-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full bg-white text-black font-bold text-xs inline-flex items-center justify-center gap-1.5 border border-white hover:bg-zinc-200 transition-all shadow-md cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-emerald-700">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${primaryEmail}`}
                    className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full bg-zinc-900 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 border border-zinc-700 hover:border-white hover:bg-zinc-800 transition-all cursor-pointer active:scale-95 leading-none shrink-0"
                  >
                    <span>Abrir E-mail</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Profiles Grid */}
            <div className="space-y-2">
              <p className="font-consolas text-xs text-zinc-500">// Redes & Repositórios Oficiais</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://github.com/aldemirsalesdev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-black border border-zinc-800 hover:border-zinc-600 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-white shrink-0 group-hover:text-emerald-400 transition-colors" />
                    <div>
                      <span className="text-xs font-bold text-white block">GitHub</span>
                      <span className="text-[11px] font-consolas text-zinc-400">@aldemirsalesdev</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                </a>

                <a
                  href="https://linkedin.com/in/aldemirsales"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-black border border-zinc-800 hover:border-zinc-600 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-sky-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-white block">LinkedIn</span>
                      <span className="text-[11px] font-consolas text-zinc-400">/in/aldemirsales</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </FadeInUp>

      {/* Footer */}
      <FadeInUp delay={0.16} yOffset={16}>
        <footer className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs font-consolas text-zinc-400 gap-3 text-center sm:text-left">
          <p>© 2026 Aldemir Sales • Desenvolvedor Full Stack em Formação</p>
          <p className="text-zinc-500">
            Desenvolvido com React & TypeScript <span className="text-zinc-600">•</span> Desenvolvido com auxílio de IA
          </p>
        </footer>
      </FadeInUp>

    </section>
  );
}
